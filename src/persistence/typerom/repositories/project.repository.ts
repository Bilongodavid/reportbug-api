import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProjectEntity } from '../entities/project.entity';
import { IProjectRepository } from 'src/domain/repositories/project.repository';
import { ProjectModel } from 'src/domain/models/project.model';

@Injectable()
export class ProjectRepository implements IProjectRepository {
  constructor(
    @InjectRepository(ProjectEntity)
    private readonly projectRepository: Repository<ProjectEntity>,
  ) {}
  x;

  async save(project: ProjectModel): Promise<ProjectModel> {
    const entity = this.projectRepository.create(project);
    return await this.projectRepository.save(entity);
  }

  async update(project: ProjectModel): Promise<ProjectEntity> {
    return await this.projectRepository.save(project);
  }

  async findById(id: string): Promise<ProjectModel | null> {
    return await this.projectRepository.findOne({ where: { id } });
  }

  async findAll(): Promise<ProjectModel[]> {
    return await this.projectRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  async delete(id: string): Promise<void> {
    await this.projectRepository.delete(id);
  }
}
