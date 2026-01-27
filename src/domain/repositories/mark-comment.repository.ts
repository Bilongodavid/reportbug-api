import { MarkCommentModel } from '../models/mark-comment.model';
import { IBaseRepository } from './base.repository';

export interface IMarkCommentRepository extends IBaseRepository<MarkCommentModel> {
  deleteByMarkId(markId: string): Promise<void>;
}
