import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { MarkCommentEntity } from './mark-comment.entity';
import { ProjectEntity } from './project.entity';
enum UserRole {
  USER = 'USER',
  ADMIN = 'ADMIN',
}

@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ unique: true })
  email: string;

  @Column({ nullable: true })
  pendingEmail?: string;

  @Column()
  password: string;

  @Column({ type: 'enum', enum: UserRole })
  role: UserRole;

  @Column('boolean')
  isActive: boolean;

  @Column({ nullable: true })
  otp?: string;

  @Column({ nullable: true })
  otpExpiresAt?: Date;

  @Column({ default: 0 })
  otpAttempts: number;

  @Column({ nullable: true })
  refreshToken?: string;

  @OneToMany(() => MarkCommentEntity, (comment) => comment.user)
  comments: MarkCommentEntity[];

  @OneToMany(() => ProjectEntity, (project) => project.createdBy)
  projects: ProjectEntity[];
}
