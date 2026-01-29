import { Injectable } from '@nestjs/common';
import { ProjectModel } from 'src/domain/models/project.model';
import { ProjectUseCase } from 'src/domain/usecase/project.usecase';

@Injectable()
export class ProjectService {
  constructor(private readonly projectUseCase: ProjectUseCase) {}

  create(project: ProjectModel): Promise<ProjectModel> {
    return this.projectUseCase.create(project);
  }

  update(id: string, project: ProjectModel): Promise<ProjectModel> {
    project.id = id;
    return this.projectUseCase.update(project);
  }

  findById(id: string): Promise<ProjectModel | null> {
    return this.projectUseCase.findById(id);
  }

  findByProjectId(projectId: string): Promise<ProjectModel> {
    return this.projectUseCase.findByProjectId(projectId);
  }

  findAll(): Promise<ProjectModel[]> {
    return this.projectUseCase.findAll();
  }

  delete(id: string): Promise<string> {
    return this.projectUseCase.delete(id);
  }

  activate(projectId: string): Promise<ProjectModel> {
    return this.projectUseCase.activate(projectId);
  }

  deactivate(projectId: string): Promise<ProjectModel> {
    return this.projectUseCase.deactivate(projectId);
  }

  toggleStatus(projectId: string): Promise<ProjectModel> {
    return this.projectUseCase.toggleStatus(projectId);
  }
}
