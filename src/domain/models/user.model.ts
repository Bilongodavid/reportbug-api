import { MarkCommentModel } from './mark-comment.model';
import { ProjectModel } from './project.model';

export enum UserRole {
  USER = 'USER',
  ADMIN = 'ADMIN',
}

export class UserModel {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  pendingEmail?: string;
  password: string;
  otp?: string;
  otpAttempts: number;
  isActive: boolean;
  otpExpiresAt?: Date;
  refreshToken?: string;
  accessToken?: string;
  role: UserRole;
  comments: MarkCommentModel[];
  projects: ProjectModel[];
}
