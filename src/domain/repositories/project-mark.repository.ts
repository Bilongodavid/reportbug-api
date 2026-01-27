import { ProjectMarkModel } from './../models/project-mark.model';
import { IBaseRepository } from './base.repository';

export interface IProjectMarkRepository extends IBaseRepository<ProjectMarkModel> {
  findByProjectId(projectId: string): Promise<ProjectMarkModel[]>;
  deleteByProjectId(projectId: string): Promise<void>;
}
