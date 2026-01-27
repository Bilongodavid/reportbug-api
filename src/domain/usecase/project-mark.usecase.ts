import { ERROR_MESSAGES } from 'src/shared/constants/error-messages.constant';
import { IException } from '../interfaces/exceptions.interface';
import { ProjectMarkModel } from '../models/project-mark.model';
import { IMarkCommentRepository } from '../repositories/mark-comment.repository';
import { IProjectMarkRepository } from '../repositories/project-mark.repository';
import { IProjectRepository } from '../repositories/project.repository';
import { SUCCESS_MESSAGES } from 'src/shared/constants/success-messages.constant';

export class ProjectMarkUseCase {
  constructor(
    private readonly projectRepository: IProjectRepository,
    private readonly markRepository: IProjectMarkRepository,
    private readonly commentRepository: IMarkCommentRepository,
    private readonly exception: IException,
  ) {}

  async create(data: ProjectMarkModel): Promise<ProjectMarkModel> {
    await this.checkProjectExistsAndActive(data.projectId);
    return await this.markRepository.save(data);
  }

  async update(
    markId: string,
    data: ProjectMarkModel,
  ): Promise<ProjectMarkModel> {
    const mark = await this.markRepository.findById(markId);

    if (!mark) {
      throw this.exception.NotFoundException({
        message: ERROR_MESSAGES.MARK_NOT_FOUND,
      });
    }
    return await this.markRepository.update(data);
  }

  async findById(markId: string): Promise<ProjectMarkModel> {
    const mark = await this.markRepository.findById(markId);

    if (!mark) {
      throw this.exception.NotFoundException({
        message: ERROR_MESSAGES.MARK_NOT_FOUND,
      });
    }

    return mark;
  }
  async findAll(): Promise<ProjectMarkModel[]> {
    return await this.markRepository.findAll();
  }

  async delete(markId: string): Promise<string> {
    const mark = await this.markRepository.findById(markId);

    if (!mark) {
      throw this.exception.NotFoundException({
        message: ERROR_MESSAGES.MARK_NOT_FOUND,
      });
    }

    await this.commentRepository.deleteByMarkId(markId);

    await this.markRepository.delete(markId);

    return SUCCESS_MESSAGES.RESOURCE_DELETED;
  }

  private async checkProjectExistsAndActive(projectId: string): Promise<void> {
    const project = await this.projectRepository.findById(projectId);

    if (!project) {
      throw this.exception.NotFoundException({
        message: ERROR_MESSAGES.PROJECT_NOT_FOUND,
      });
    }

    if (!project.isActive) {
      throw this.exception.badRequestException({
        message: ERROR_MESSAGES.PROJECT_INACTIVE,
      });
    }
  }
}
