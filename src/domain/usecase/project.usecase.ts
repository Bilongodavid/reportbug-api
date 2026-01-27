import { ERROR_MESSAGES } from 'src/shared/constants/error-messages.constant';
import { IException } from '../interfaces/exceptions.interface';
import { ProjectModel } from '../models/project.model';
import { IMarkCommentRepository } from '../repositories/mark-comment.repository';
import { IProjectMarkRepository } from '../repositories/project-mark.repository';
import { IProjectRepository } from '../repositories/project.repository';
import { SUCCESS_MESSAGES } from 'src/shared/constants/success-messages.constant';

export class ProjectUseCase {
  constructor(
    private readonly projectRepository: IProjectRepository,
    private readonly markRepository: IProjectMarkRepository,
    private readonly commentRepository: IMarkCommentRepository,
    private readonly exception: IException,
  ) {}

  async create(data: ProjectModel): Promise<ProjectModel> {
    return await this.projectRepository.save(data);
  }

  async update(data: ProjectModel): Promise<ProjectModel> {
    const project = await this.projectRepository.findById(data.id);

    if (!project) {
      throw this.exception.NotFoundException({
        message: ERROR_MESSAGES.PROJECT_NOT_FOUND,
      });
    }
    return await this.projectRepository.update(data);
  }

  async findById(id: string): Promise<ProjectModel | null> {
    return await this.projectRepository.findById(id);
  }

  async findByProjectId(projectId: string): Promise<ProjectModel> {
    const project = await this.projectRepository.findById(projectId);

    if (!project) {
      throw this.exception.NotFoundException({
        message: ERROR_MESSAGES.PROJECT_NOT_FOUND,
      });
    }

    return project;
  }

  async findAll(): Promise<ProjectModel[]> {
    return await this.projectRepository.findAll();
  }

  async delete(id: string): Promise<string> {
    const project = await this.projectRepository.findById(id);

    if (!project) {
      throw this.exception.NotFoundException({
        message: ERROR_MESSAGES.PROJECT_NOT_FOUND,
      });
    }

    const marks = await this.markRepository.findByProjectId(id);

    for (const mark of marks) {
      await this.commentRepository.deleteByMarkId(mark.id);
    }

    await this.markRepository.deleteByProjectId(id);

    await this.projectRepository.delete(id);

    return SUCCESS_MESSAGES.RESOURCE_DELETED;
  }

  async activate(projectId: string): Promise<ProjectModel> {
    const project = await this.projectRepository.findById(projectId);

    if (!project) {
      throw this.exception.NotFoundException({
        message: ERROR_MESSAGES.PROJECT_NOT_FOUND,
      });
    }
    project.isActive = true;

    return await this.projectRepository.update(project);
  }

  async deactivate(projectId: string): Promise<ProjectModel> {
    const project = await this.projectRepository.findById(projectId);

    if (!project) {
      throw this.exception.NotFoundException({
        message: ERROR_MESSAGES.PROJECT_NOT_FOUND,
      });
    }

    project.isActive = false;
    return await this.projectRepository.update(project);
  }

  async toggleStatus(projectId: string): Promise<ProjectModel> {
    const project = await this.projectRepository.findById(projectId);

    if (!project) {
      throw this.exception.NotFoundException({
        message: ERROR_MESSAGES.PROJECT_NOT_FOUND,
      });
    }

    if (project.isActive) {
      project.isActive = false;
    } else {
      project.isActive = true;
    }

    return await this.projectRepository.update(project);
  }
}
