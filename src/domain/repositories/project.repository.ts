import { ProjectModel } from '../models/project.model';
import { IBaseRepository } from './base.repository';

export interface IProjectRepository extends IBaseRepository<ProjectModel> {}
