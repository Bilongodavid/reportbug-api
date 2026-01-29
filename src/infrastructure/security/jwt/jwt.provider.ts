import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { IJwtProvider } from 'src/domain/interfaces/jwt-provider.interface';

@Injectable()
export class NestJwtProvider implements IJwtProvider {
  constructor(private readonly jwtService: JwtService) {}

  sign(payload: Buffer, secret?: string | Buffer, expiresIn?: number): string {
    return this.jwtService.sign(payload, { secret, expiresIn });
  }
  verify(token: string): object {
    return this.jwtService.verify(token);
  }
}
