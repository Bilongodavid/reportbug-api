import { IMarkCommentRepository } from '../../../../domain/repositories/mark-comment.repository';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MarkCommentEntity } from '../entities/mark-comment.entity';

@Injectable()
export class MarkCommentRepository implements IMarkCommentRepository {
  constructor(
    @InjectRepository(MarkCommentEntity)
    private readonly markCommentRepository: Repository<MarkCommentEntity>,
  ) {}

  async save(markComment: MarkCommentEntity): Promise<MarkCommentEntity> {
    const entity = this.markCommentRepository.create(markComment);
    return await this.markCommentRepository.save(entity);
  }

  async update(markComment: MarkCommentEntity): Promise<MarkCommentEntity> {
    return await this.markCommentRepository.save(markComment);
  }

  async findById(id: string): Promise<MarkCommentEntity | null> {
    return await this.markCommentRepository.findOne({ where: { id } });
  }

  async findAll(): Promise<MarkCommentEntity[]> {
    return await this.markCommentRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  async delete(id: string): Promise<void> {
    await this.markCommentRepository.delete(id);
  }
  async deleteByMarkId(markId: string): Promise<void> {
    await this.markCommentRepository.delete({ markId });
  }
}
