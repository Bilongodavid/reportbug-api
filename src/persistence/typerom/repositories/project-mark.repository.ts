import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IProjectMarkRepository } from 'src/domain/repositories/project-mark.repository';
import { ProjectMarkModel } from 'src/domain/models/project-mark.model';
import { ProjectMarkEntity } from '../entities/project-mark.entity';

@Injectable()
export class ProjectMarkRepository implements IProjectMarkRepository {
  constructor(
    @InjectRepository(ProjectMarkEntity)
    private readonly projectMarkRepository: Repository<ProjectMarkEntity>,
  ) {}

  async save(project: ProjectMarkModel): Promise<ProjectMarkModel> {
    const entity = this.projectMarkRepository.create(project);
    return await this.projectMarkRepository.save(entity);
  }

  async update(project: ProjectMarkModel): Promise<ProjectMarkModel> {
    return await this.projectMarkRepository.save(project);
  }

  async findById(id: string): Promise<ProjectMarkModel | null> {
    return await this.projectMarkRepository.findOne({ where: { id } });
  }

  async findAll(): Promise<ProjectMarkModel[]> {
    return await this.projectMarkRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  async delete(id: string): Promise<void> {
    await this.projectMarkRepository.delete(id);
  }
  findByProjectId(projectId: string): Promise<ProjectMarkModel[]> {
    return this.projectMarkRepository.find({ where: { projectId } });
  }
  async deleteByProjectId(projectId: string): Promise<void> {
    await this.projectMarkRepository.delete({ projectId });
  }
}
