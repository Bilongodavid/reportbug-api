import { ProjectMarkModel } from './project-mark.model';
import { UserModel } from './user.model';
export class ProjectModel {
  id: string;
  name: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  marks: ProjectMarkModel[];
  createdById: string;
  createdBy: UserModel;
}
