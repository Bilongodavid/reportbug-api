import { ProjectMarkModel } from './project-mark.model';
export class ProjectModel {
  id: string;
  name: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  marks: ProjectMarkModel[];
}
