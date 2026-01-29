import { Injectable } from '@nestjs/common';
import { ProjectMarkModel } from 'src/domain/models/project-mark.model';
import { ProjectMarkUseCase } from 'src/domain/usecase/project-mark.usecase';

@Injectable()
export class ProjectMarkService {
  constructor(private readonly projectMarkUseCase: ProjectMarkUseCase) {}

  create(mark: ProjectMarkModel): Promise<ProjectMarkModel> {
    return this.projectMarkUseCase.create(mark);
  }

  update(markId: string, mark: ProjectMarkModel): Promise<ProjectMarkModel> {
    return this.projectMarkUseCase.update(markId, mark);
  }

  findById(markId: string): Promise<ProjectMarkModel> {
    return this.projectMarkUseCase.findById(markId);
  }

  findAll(): Promise<ProjectMarkModel[]> {
    return this.projectMarkUseCase.findAll();
  }

  delete(markId: string): Promise<string> {
    return this.projectMarkUseCase.delete(markId);
  }
}
