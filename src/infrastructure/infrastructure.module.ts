import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { JwtAuthGuard } from './security/guard/jwt-auth.guard';
import { UserUseCase } from 'src/domain/usecase/user.usecase';
import { IUserRepository } from 'src/domain/repositories/user.repository';
import { IException } from 'src/domain/interfaces/exceptions.interface';
import { IMailer } from 'src/domain/interfaces/mailer.interface';
import {
  IJwtConfig,
  IJwtProvider,
} from 'src/domain/interfaces/jwt-provider.interface';
import { UserRepository } from 'src/infrastructure/persistence/typerom/repositories/user.repository.';
import { Exceptions } from './exceptions/exceptions.impl';
import { NodemailerMailer } from './mailer/nodemailer.mailer';
import { NestJwtProvider } from './security/jwt/jwt.provider';
import { JwtStrategy } from './security/strategy/jwt.strategy';
import { AuthService } from './services/auth.service';
import { ConfigService } from '@nestjs/config';
import { MarkCommentUseCase } from 'src/domain/usecase/mark-comment.usecase';
import { IProjectMarkRepository } from 'src/domain/repositories/project-mark.repository';
import { IMarkCommentRepository } from 'src/domain/repositories/mark-comment.repository';
import { MarkCommentRepository } from 'src/infrastructure/persistence/typerom/repositories/mark-comment.repository';
import { ProjectMarkRepository } from 'src/infrastructure/persistence/typerom/repositories/project-mark.repository';
import { ProjectMarkUseCase } from 'src/domain/usecase/project-mark.usecase';
import { IProjectRepository } from 'src/domain/repositories/project.repository';
import { ProjectRepository } from 'src/infrastructure/persistence/typerom/repositories/project.repository';
import { ProjectUseCase } from 'src/domain/usecase/project.usecase';
import { JwtModule } from '@nestjs/jwt';
import { UserEntity } from './persistence/typerom/entities/user.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProjectEntity } from './persistence/typerom/entities/project.entity';
import { MarkCommentEntity } from './persistence/typerom/entities/mark-comment.entity';
import { ProjectMarkEntity } from './persistence/typerom/entities/project-mark.entity';
import { AuthController } from './controllers/auth.controller';
import { ProjectController } from './controllers/project.controller';
import { MarkCommentController } from './controllers/mark-comment.controller';
import { ProjectMarkController } from './controllers/project-mark.controller';
import { ProjectService } from './services/project.service';
import { MarkCommentService } from './services/mark-comment.service';
import { ProjectMarkService } from './services/project-mark.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      UserEntity,
      ProjectEntity,
      MarkCommentEntity,
      ProjectMarkEntity,
    ]),
    JwtModule.register({
      secret: process.env.JWT_ACCESS_SECRET || 'CjqbjMN6f2bcwzVbvf',
      signOptions: { expiresIn: '60s' },
    }),
  ],
  providers: [
    UserRepository,
    ProjectService,
    MarkCommentService,
    ProjectMarkService,
    MarkCommentRepository,
    ProjectMarkRepository,
    ProjectRepository,
    AuthService,
    JwtStrategy,
    NodemailerMailer,
    Exceptions,
    NestJwtProvider,
    {
      provide: UserUseCase,
      useFactory: (
        repo: IUserRepository,
        ex: IException,
        mailer: IMailer,
        jwt: IJwtProvider,
        config: ConfigService,
      ) => {
        const jwtConfig: IJwtConfig = {
          accessSecret: config.get('JWT_ACCESS_SECRET') || '',
          refreshSecret: config.get('JWT_EXPIRE_ACCESSJWT_REFRESH_SECRET') || '',
          accessExpiration: Number(config.get('JWT_EXPIRE_ACCESS')),
          refreshExpiration: Number(config.get('JWT_EXPIRE_REFRESH')),
        };
        return new UserUseCase(repo, ex, mailer, jwt, jwtConfig);
      },
      inject: [
        UserRepository,
        Exceptions,
        NodemailerMailer,
        NestJwtProvider,
        ConfigService,
      ],
    },
    {
      provide: MarkCommentUseCase,
      useFactory: (
        markRepository: IProjectMarkRepository,
        commentRepository: IMarkCommentRepository,
        exception: IException,
      ) => {
        return new MarkCommentUseCase(
          markRepository,
          commentRepository,
          exception,
        );
      },
      inject: [MarkCommentRepository, ProjectMarkRepository, Exceptions],
    },
    {
      provide: ProjectMarkUseCase,
      useFactory: (
        projectRepository: IProjectRepository,
        markRepository: IProjectMarkRepository,
        commentRepository: IMarkCommentRepository,
        exception: IException,
      ) => {
        return new ProjectMarkUseCase(
          projectRepository,
          markRepository,
          commentRepository,
          exception,
        );
      },
      inject: [
        ProjectRepository,
        ProjectMarkRepository,
        MarkCommentRepository,
        Exceptions,
      ],
    },
    {
      provide: ProjectUseCase,
      useFactory: (
        projectRepository: IProjectRepository,
        markRepository: IProjectMarkRepository,
        commentRepository: IMarkCommentRepository,
        exception: IException,
      ) => {
        return new ProjectUseCase(
          projectRepository,
          markRepository,
          commentRepository,
          exception,
        );
      },
      inject: [
        ProjectRepository,
        ProjectMarkRepository,
        MarkCommentRepository,
        Exceptions,
      ],
    },
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
  ],
  controllers: [
    AuthController,
    ProjectController,
    MarkCommentController,
    ProjectMarkController,
  ],
})
export class InfrastructureModule {}
