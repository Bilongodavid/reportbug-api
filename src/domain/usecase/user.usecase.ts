import { HashPassword } from 'src/shared/utils/hash-password.util';
import { UserModel, UserRole } from '../models/user.model';
import { IUserRepository } from '../repositories/user.repository';
import otpGenerator from 'otp-generator';
import { IException } from '../interfaces/exceptions.interface';
import { ERROR_MESSAGES } from 'src/shared/constants/error-messages.constant';
import { SUCCESS_MESSAGES } from 'src/shared/constants/success-messages.constant';
import { IMailer } from '../interfaces/mailer.interface';
import { IJwtConfig, IJwtProvider } from '../interfaces/jwt-provider.interface';
import {
  htmlTemplateChangeEmail,
  htmlTemplateCreateUserAdmin,
  htmlTemplateForgotPassword,
  htmlTemplateRegister,
  htmlTemplateResetPassword,
} from 'src/shared/constants/template/email-register.template';

export class UserUseCase {
  constructor(
    private readonly userRepository: IUserRepository,
    private exception: IException,
    private readonly mailer: IMailer,
    private readonly jwt: IJwtProvider,
    private readonly jwtConfig: IJwtConfig,
  ) {}

  async register(userData: UserModel): Promise<UserModel> {
    await this.checkUserExists(userData.email);
    userData.password = await HashPassword.hash(userData.password);
    userData.otp = otpGenerator.generate(6, {
      upperCaseAlphabets: false,
      specialChars: false,
    });
    userData.isActive = false;
    userData.role = UserRole.USER;

    await this.mailer.send(
      userData.email,
      'Bienvenue sur TOGA !',
      htmlTemplateRegister(userData.firstName, userData.otp!),
    );

    return await this.userRepository.save(userData);
  }

  async create(userData: UserModel): Promise<UserModel> {
    await this.checkUserExists(userData.email);
    const passwordGenerate = (userData.password = otpGenerator.generate(8));
    userData.password = await HashPassword.hash(passwordGenerate);
    userData.isActive = true;
    await this.mailer.send(
      userData.email,
      'Votre compte TOGA a été créé',
      htmlTemplateCreateUserAdmin(userData.firstName, passwordGenerate),
    );
    return await this.userRepository.save(userData);
  }

  async login(userData: UserModel): Promise<UserModel> {
    const user = await this.userRepository.findByEmail(userData.email);

    if (
      !user ||
      !(await HashPassword.cHash(userData.password, user.password))
    ) {
      throw this.exception.UnauthorizedException({
        message: ERROR_MESSAGES.INVALID_CREDENTIALS,
      });
    }


    const payload = { sub: user.id, username: user.email };
try {
  
    user.accessToken = this.jwt.sign(
      payload,
      this.jwtConfig.accessSecret,
      this.jwtConfig.accessExpiration,
    );


    user.refreshToken = this.jwt.sign(
      payload,
      this.jwtConfig.refreshSecret,
      this.jwtConfig.refreshExpiration,
    );
} catch (error) {
  console.log(error);
  
  throw this.exception.badRequestException({
    message: ERROR_MESSAGES.INVALID_CREDENTIALS,
  });
}


    return user;
  }

  async forgotPassword(email: string): Promise<string> {
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw this.exception.badRequestException({
        message: ERROR_MESSAGES.OTP_INVALID,
      });
    }

    user.otp = otpGenerator.generate(6, {
      upperCaseAlphabets: false,
      specialChars: false,
    });

    await this.userRepository.save(user);

    await this.mailer.send(
      email,
      'Réinitialisation de votre mot de passe TOGA',
      htmlTemplateForgotPassword(user.email, user.otp!),
    );
    return SUCCESS_MESSAGES.OPERATION_SUCCESS;
  }

  async resetPassword(userData: UserModel): Promise<UserModel> {
    const user = await this.userRepository.findByEmail(userData.email);
    if (!user)
      throw this.exception.badRequestException({
        message: ERROR_MESSAGES.USER_NOT_FOUND,
      });
    if (user.otp !== userData.otp) {
      throw this.exception.badRequestException({
        message: ERROR_MESSAGES.OTP_INVALID,
      });
    }

    user.password = await HashPassword.hash(userData.password);
    user.otp = undefined;

    await this.mailer.send(
      userData.email,
      'Votre mot de passe TOGA a été réinitialisé',
      htmlTemplateResetPassword(userData.firstName),
    );

    return await this.userRepository.save(user);
  }
  async resendOtp(email: string): Promise<string> {
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw this.exception.badRequestException({
        message: ERROR_MESSAGES.USER_NOT_FOUND,
      });
    }

    if (user.isActive) {
      throw this.exception.badRequestException({
        message: ERROR_MESSAGES.ACCOUNT_ACTIVATED,
      });
    }

    const otp = otpGenerator.generate(6, {
      upperCaseAlphabets: false,
      specialChars: false,
    });

    user.otp = otp;

    await this.userRepository.save(user);

    await this.mailer.send(
      user.email,
      'Votre nouveau code de confirmation TOGA',
      htmlTemplateRegister(user.firstName, otp),
    );
    return SUCCESS_MESSAGES.OPERATION_SUCCESS;
  }

  async activateAccount(userData: UserModel): Promise<UserModel> {
    const user = await this.userRepository.findByEmail(userData.email);
    if (!user) {
      throw this.exception.badRequestException({
        message: ERROR_MESSAGES.USER_NOT_FOUND,
      });
    }
    if (user.isActive) {
      throw this.exception.badRequestException({
        message: ERROR_MESSAGES.ACCOUNT_ACTIVATED,
      });
    }

    if (user.otp !== userData.otp) {
      throw this.exception.badRequestException({
        message: ERROR_MESSAGES.OTP_INVALID,
      });
    }

    user.isActive = true;
    user.otp = undefined;

    return await this.userRepository.update(user);
  }

  async deactivateAccount(userId: string): Promise<string> {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw this.exception.badRequestException({
        message: ERROR_MESSAGES.USER_NOT_FOUND,
      });
    }
    user.isActive = false;

    await this.userRepository.save(user);
    return SUCCESS_MESSAGES.OPERATION_SUCCESS;
  }

  async activateAccountByAdmin(userId: string): Promise<string> {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw this.exception.badRequestException({
        message: ERROR_MESSAGES.USER_NOT_FOUND,
      });
    }

    user.isActive = true;

    await this.userRepository.save(user);
    return SUCCESS_MESSAGES.OPERATION_SUCCESS;
  }

  async changeEmail(userData: UserModel): Promise<string> {
    const user = await this.userRepository.findByEmail(userData.email);

    if (user) {
      throw this.exception.badRequestException({
        message: ERROR_MESSAGES.USER_ALREADY_EXISTS,
      });
    }
    const userResponse = await this.userRepository.findById(userData.id);

    if (!userResponse) {
      throw this.exception.badRequestException({
        message: ERROR_MESSAGES.USER_NOT_FOUND,
      });
    }
    const otp = otpGenerator.generate(6, {
      upperCaseAlphabets: false,
      specialChars: false,
    });

    userResponse.pendingEmail = userData.email;
    userResponse.otp = otp;

    await this.userRepository.save(userResponse);

    await this.mailer.send(
      userData.email,
      'Confirmation de changement d’email TOGA',
      htmlTemplateChangeEmail(userData.firstName, otp),
    );
    return SUCCESS_MESSAGES.OPERATION_SUCCESS;
  }

  async confirmChangeEmail(userData: UserModel): Promise<string> {
    const user = await this.userRepository.findById(userData.id);

    if (!user) {
      throw this.exception.NotFoundException({
        message: ERROR_MESSAGES.INVALID_CREDENTIALS,
      });
    }

    if (user.otp !== userData.otp) {
      throw this.exception.badRequestException({
        message: ERROR_MESSAGES.OTP_INVALID,
      });
    }

    user.email = userData.pendingEmail || userData.email;
    user.pendingEmail = undefined;
    user.otp = undefined;

    await this.userRepository.save(user);
    return SUCCESS_MESSAGES.OPERATION_SUCCESS;
  }

  async verifyOtp(userData: UserModel): Promise<boolean> {
    const user = await this.userRepository.findByEmail(userData.email);
    if (!user) {
      throw this.exception.NotFoundException({
        message: ERROR_MESSAGES.INVALID_CREDENTIALS,
      });
    }

    return user.otp === userData.otp;
  }

  async update(userData: UserModel): Promise<UserModel> {
    const user = await this.userRepository.findById(userData.id);
    if (!user) {
      throw this.exception.NotFoundException({
        message: ERROR_MESSAGES.USER_NOT_FOUND,
      });
    }
    return await this.userRepository.update(userData);
  }

  async delete(userId: string): Promise<string> {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw this.exception.NotFoundException({
        message: ERROR_MESSAGES.USER_NOT_FOUND,
      });
    }
    await this.userRepository.delete(userId);
    return SUCCESS_MESSAGES.RESOURCE_DELETED;
  }

  async findById(userId: string): Promise<UserModel | null> {
    return await this.userRepository.findById(userId);
  }

  async findAll(): Promise<UserModel[]> {
    return await this.userRepository.findAll();
  }

  async findByEmail(email: string): Promise<UserModel | null> {
    return await this.userRepository.findByEmail(email);
  }
  async findByRefreshToken(refreshToken: string): Promise<UserModel> {
    const user = await this.userRepository.findByRefreshToken(refreshToken);
    if (!user) {
      throw this.exception.badRequestException({
        message: ERROR_MESSAGES.USER_NOT_FOUND,
      });
    }
    return user;
  }

  private async checkUserExists(email: string): Promise<void> {
    const user = await this.userRepository.findByEmail(email);
    if (user) {
      throw this.exception.badRequestException({
        message: ERROR_MESSAGES.USER_ALREADY_EXISTS,
      });
    }
  }
}
