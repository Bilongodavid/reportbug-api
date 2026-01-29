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
import { UserEntity } from './user.entity';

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

  @Column()
  userId: string;

  @ManyToOne(() => UserEntity, (user) => user.comments, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'userId' })
  user: UserEntity;

  @Column({ type: 'text' })
  content: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
