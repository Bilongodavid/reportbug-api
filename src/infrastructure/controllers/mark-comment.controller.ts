import {
  Controller,
  Post,
  Put,
  Get,
  Param,
  Body,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { MarkCommentService } from '../services/mark-comment.service';
import { CreateMarkCommentDto, UpdateMarkCommentDto } from '../dto/comment.dto';
import { User } from '../security/decorator/user.decorator';
import { UserModel } from 'src/domain/models/user.model';
import { MarkCommentModel } from 'src/domain/models/mark-comment.model';

@ApiTags('Commentaires des marks')
@Controller('mark-comments')
export class MarkCommentController {
  constructor(private readonly commentService: MarkCommentService) {}

  @Post()
  @ApiOperation({ summary: 'Créer un commentaire sur une marque' })
  @ApiResponse({ status: 201 })
  async create(@Body() dto: CreateMarkCommentDto, @User() user: UserModel) {
    const markComment = this.buildMarkComment(dto, user);
    return this.commentService.create(markComment);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Mettre à jour un commentaire' })
  @ApiResponse({ status: 200 })
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateMarkCommentDto,
    @User() user: UserModel,
  ) {
    const markComment = this.buildMarkComment(dto, user);
    return this.commentService.update(id, markComment);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtenir un commentaire par ID' })
  @ApiResponse({ status: 200 })
  async findById(@Param('id') id: string) {
    return await this.commentService.findById(id);
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les commentaires' })
  @ApiResponse({ status: 200, type: [CreateMarkCommentDto] })
  async findAll() {
    return await this.commentService.findAll();
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Supprimer un commentaire' })
  @ApiResponse({ status: 200, type: String })
  async delete(@Param('id') id: string) {
    return await this.commentService.delete(id);
  }

  @Delete('by-mark/:markId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Supprimer tous les commentaires d’une marque' })
  @ApiResponse({ status: 200, type: String })
  async deleteByMarkId(@Param('markId') markId: string) {
    return await this.commentService.deleteByMarkId(markId);
  }

  private buildMarkComment(
    dto: Partial<CreateMarkCommentDto & UpdateMarkCommentDto>,
    user: UserModel,
  ): MarkCommentModel {
    const markComment = new MarkCommentModel();

    if (dto.markId) {
      markComment.markId = dto.markId;
    }

    if (dto.content) {
      markComment.content = dto.content;
    }

    markComment.userId = user.id;
    markComment.user = user;

    return markComment;
  }
}
