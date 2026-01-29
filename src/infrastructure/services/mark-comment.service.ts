import { Injectable } from '@nestjs/common';
import { MarkCommentModel } from 'src/domain/models/mark-comment.model';
import { MarkCommentUseCase } from 'src/domain/usecase/mark-comment.usecase';

@Injectable()
export class MarkCommentService {
  constructor(private readonly markCommentUseCase: MarkCommentUseCase) {}

  create(comment: MarkCommentModel): Promise<MarkCommentModel> {
    return this.markCommentUseCase.create(comment);
  }

  update(
    commentId: string,
    comment: MarkCommentModel,
  ): Promise<MarkCommentModel> {
    return this.markCommentUseCase.update(commentId, comment);
  }

  findById(commentId: string): Promise<MarkCommentModel> {
    return this.markCommentUseCase.findById(commentId);
  }

  findAll(): Promise<MarkCommentModel[]> {
    return this.markCommentUseCase.findAll();
  }

  delete(commentId: string): Promise<string> {
    return this.markCommentUseCase.delete(commentId);
  }

  deleteByMarkId(markId: string): Promise<string> {
    return this.markCommentUseCase.deleteByMarkId(markId);
  }
}
