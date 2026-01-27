import { ProjectMarkModel } from './project-mark.model';

export class MarkCommentModel {
  id: string;
  markId: string;
  mark: ProjectMarkModel;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}
