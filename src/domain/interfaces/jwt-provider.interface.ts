export interface IJwtProvider {
  sign(payload: object, secret?: string | Buffer, expiresIn?: number): string;
  verify(token: string): object;
}

export interface JwtPayload {
  sub: string;
  username: string;
}

export interface IJwtConfig {
  accessSecret: string;
  refreshSecret: string;
  accessExpiration: number;
  refreshExpiration: number;
}
