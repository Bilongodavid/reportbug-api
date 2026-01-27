import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  CreateDateColumn,
  JoinColumn,
  UpdateDateColumn,
} from 'typeorm';
import { MarkCommentEntity } from './mark-comment.entity';
import { ProjectEntity } from './project.entity';

export enum BugCategory {
  BUG = 'bug',
  UI_UX = 'ui_ux',
  CONTENT = 'content',
  PERFORMANCE = 'performance',
  IMPROVEMENT = 'improvement',
}

@Entity('project_marks')
export class ProjectMarkEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  projectId: string;

  @ManyToOne(() => ProjectEntity, (project) => project.marks, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'projectId', referencedColumnName: 'projectId' })
  project: ProjectEntity;

  @Column({ type: 'text' })
  url: string;

  @Column({ type: 'float' })
  x: number;

  @Column({ type: 'float' })
  y: number;

  @Column({ type: 'text' })
  comment: string;

  @Column({
    type: 'enum',
    enum: BugCategory,
    default: BugCategory.BUG,
  })
  category: BugCategory;

  // ===== REPORTER INFO (JSON) =====

  // ===== ANCRAGE BASIQUE =====
  @Column({ type: 'text', nullable: true })
  selector?: string;

  @Column({ length: 100, nullable: true })
  markerId?: string;

  @Column({ type: 'float', nullable: true })
  relativeOffsetX?: number;

  @Column({ type: 'float', nullable: true })
  relativeOffsetY?: number;

  // ===== ANCRAGE ENRICHI v2 =====
  @Column({ type: 'json', nullable: true })
  parentSelectors?: string[];

  @Column({ length: 50, nullable: true })
  textContent?: string;

  @Column({ type: 'text', nullable: true })
  className?: string;

  @Column({ type: 'json', nullable: true })
  dataAttributes?: Record<string, string>;

  @OneToMany(() => MarkCommentEntity, (comment) => comment.mark)
  comments: MarkCommentEntity[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
