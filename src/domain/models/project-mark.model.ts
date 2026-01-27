import { BugCategory } from '../enums/bug-category.enum';
import { MarkCommentModel } from './mark-comment.model';
import { ProjectModel } from './project.model';

export class ProjectMarkModel {
  id: string;
  projectId: string;
  project: ProjectModel;
  url: string;
  x: number;
  y: number;
  comment: string;
  category: BugCategory;
  comments: MarkCommentModel[];
  createdAt: Date;
  updatedAt: Date;
}
