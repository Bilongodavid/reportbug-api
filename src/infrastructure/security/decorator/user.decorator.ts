import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { UserModel } from 'src/domain/models/user.model';
import { Request } from 'express';

export interface AuthRequest extends Request {
  user: UserModel;
}
export const User = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest<AuthRequest>();
    return request.user;
  },
);
