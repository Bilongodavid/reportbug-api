import { ProjectMarkModel } from './project-mark.model';
import { UserModel } from './user.model';

export class MarkCommentModel {
  id: string;
  markId: string;
  mark: ProjectMarkModel;
  content: string;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
  user: UserModel;
}
