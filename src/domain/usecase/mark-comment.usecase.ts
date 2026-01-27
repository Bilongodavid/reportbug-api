import { ERROR_MESSAGES } from 'src/shared/constants/error-messages.constant';
import { IException } from '../interfaces/exceptions.interface';
import { MarkCommentModel } from '../models/mark-comment.model';
import { IMarkCommentRepository } from '../repositories/mark-comment.repository';
import { IProjectMarkRepository } from '../repositories/project-mark.repository';
import { SUCCESS_MESSAGES } from 'src/shared/constants/success-messages.constant';

export class MarkCommentUseCase {
  constructor(
    private readonly markRepository: IProjectMarkRepository,
    private readonly commentRepository: IMarkCommentRepository,
    private readonly exception: IException,
  ) {}

  async create(data: MarkCommentModel): Promise<MarkCommentModel> {
    await this.checkMarkExists(data.markId);
    return await this.commentRepository.save(data);
  }

  async update(
    commentId: string,
    data: MarkCommentModel,
  ): Promise<MarkCommentModel> {
    const comment = await this.commentRepository.findById(commentId);

    if (!comment) {
      throw this.exception.NotFoundException({
        message: ERROR_MESSAGES.COMMENT_NOT_FOUND,
      });
    }

    return await this.commentRepository.update(data);
  }

  async findById(commentId: string): Promise<MarkCommentModel> {
    const comment = await this.commentRepository.findById(commentId);

    if (!comment) {
      throw this.exception.NotFoundException({
        message: ERROR_MESSAGES.COMMENT_NOT_FOUND,
      });
    }

    return comment;
  }

  async findAll(): Promise<MarkCommentModel[]> {
    return await this.commentRepository.findAll();
  }

  async delete(commentId: string): Promise<string> {
    const comment = await this.commentRepository.findById(commentId);

    if (!comment) {
      throw this.exception.NotFoundException({
        message: ERROR_MESSAGES.COMMENT_NOT_FOUND,
      });
    }

    await this.commentRepository.delete(commentId);

    return SUCCESS_MESSAGES.RESOURCE_DELETED;
  }

  async deleteByMarkId(markId: string): Promise<string> {
    await this.checkMarkExists(markId);
    await this.commentRepository.deleteByMarkId(markId);
    return SUCCESS_MESSAGES.OPERATION_SUCCESS;
  }

  private async checkMarkExists(markId: string): Promise<void> {
    const mark = await this.markRepository.findById(markId);

    if (!mark) {
      throw this.exception.NotFoundException({
        message: ERROR_MESSAGES.MARK_NOT_FOUND,
      });
    }
  }
}
