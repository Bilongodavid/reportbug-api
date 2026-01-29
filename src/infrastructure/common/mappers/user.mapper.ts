import { UserModel } from 'src/domain/models/user.model';
import {
  ActivateAccountDto,
  LoginDto,
  RegisterUserDto,
  ResetPasswordDto,
} from 'src/infrastructure/dto/auth.dto';

export class UserMapper {
  static toDomain(
    dto: RegisterUserDto | LoginDto | ResetPasswordDto | ActivateAccountDto,
  ): UserModel {
    const user = new UserModel();

    user.email = dto.email;

    if ('password' in dto) user.password = dto.password;
    if ('firstName' in dto) user.firstName = dto.firstName;
    if ('lastName' in dto) user.lastName = dto.lastName;
    if ('otp' in dto) user.otp = dto.otp;

    return user;
  }

  static toPublicResponse(user: UserModel) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _, otp: __, ...publicUser } = user;
    return publicUser;
  }
}
