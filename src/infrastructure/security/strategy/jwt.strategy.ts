import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserModel } from 'src/domain/models/user.model';
import { ERROR_MESSAGES } from 'src/shared/constants/error-messages.constant';
import { JwtPayload } from 'src/domain/interfaces/jwt-provider.interface';
import { UserUseCase } from 'src/domain/usecase/user.usecase';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly userUseCase: UserUseCase) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_ACCESS_SECRET || 'CjqbjMN6f2bcwzVbvf',
    });
  }

  async validate(payload: JwtPayload) {
    const payloadData = { userId: payload.sub, email: payload.username };
    const user: UserModel | null = await this.userUseCase.findByEmail(
      payloadData.email,
    );
    if (!user) {
      throw new UnauthorizedException(ERROR_MESSAGES.UNAUTHORIZED);
    }
    return user;
  }
}
