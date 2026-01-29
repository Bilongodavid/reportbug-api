import { IBaseRepository } from './base.repository';
import { UserModel } from '../models/user.model';

export interface IUserRepository extends IBaseRepository<UserModel> {
  findByEmail(email: string): Promise<UserModel | null>;
  findByRefreshToken(refreshToken: string): Promise<UserModel | null>;
}
