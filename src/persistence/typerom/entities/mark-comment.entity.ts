import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  JoinColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ProjectMarkEntity } from './project-mark.entity';

@Entity('mark_comments')
export class MarkCommentEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  markId: string;

  @ManyToOne(() => ProjectMarkEntity, (mark) => mark.comments, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'markId' })
  mark: ProjectMarkEntity;

  @Column({ type: 'text' })
  content: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
