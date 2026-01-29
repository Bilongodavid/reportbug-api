import { Injectable } from '@nestjs/common';
import { UserModel } from 'src/domain/models/user.model';
import { UserUseCase } from 'src/domain/usecase/user.usecase';

@Injectable()
export class AuthService {
  constructor(private readonly userUseCase: UserUseCase) {}

  register(user: UserModel): Promise<UserModel> {
    return this.userUseCase.register(user);
  }

  activateAccount(user: UserModel): Promise<UserModel> {
    return this.userUseCase.activateAccount(user);
  }

  login(user: UserModel): Promise<UserModel> {
    return this.userUseCase.login(user);
  }

  refresh(refreshToken: string): Promise<UserModel> {
    return this.userUseCase.findByRefreshToken(refreshToken);
  }

  forgotPassword(email: string): Promise<string> {
    return this.userUseCase.forgotPassword(email);
  }

  resendOtp(email: string): Promise<string> {
    return this.userUseCase.resendOtp(email);
  }

  resetPassword(user: UserModel): Promise<UserModel> {
    return this.userUseCase.resetPassword(user);
  }

  update(user: UserModel): Promise<UserModel> {
    return this.userUseCase.update(user);
  }

  verifyOtp(user: UserModel): Promise<boolean> {
    return this.userUseCase.verifyOtp(user);
  }
}
