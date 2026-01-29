import { MarkCommentEntity } from 'src/infrastructure/persistence/typerom/entities/mark-comment.entity';
import { IBaseRepository } from './base.repository';

export interface IMarkCommentRepository extends IBaseRepository<MarkCommentEntity> {
  deleteByMarkId(markId: string): Promise<void>;
}
