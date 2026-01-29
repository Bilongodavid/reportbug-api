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
import { ProjectMarkService } from '../services/project-mark.service';
import { CreateProjectMarkDto, UpdateProjectMarkDto } from '../dto/mark.dto';
import { ProjectMarkModel } from 'src/domain/models/project-mark.model';

@ApiTags('Marks des projets')
@Controller('project-marks')
export class ProjectMarkController {
  constructor(private readonly markService: ProjectMarkService) {}

  @Post()
  @ApiOperation({ summary: 'Créer une marque pour un projet' })
  @ApiResponse({ status: 201 })
  async create(@Body() dto: CreateProjectMarkDto) {
    const projectMark = new ProjectMarkModel();
    Object.assign(projectMark, dto);
    return await this.markService.create(projectMark);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Mettre à jour une marque' })
  @ApiResponse({ status: 200 })
  async update(@Param('id') id: string, @Body() dto: UpdateProjectMarkDto) {
    const projectMark = new ProjectMarkModel();
    Object.assign(projectMark, dto);
    return await this.markService.update(id, projectMark);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtenir une marque par ID' })
  @ApiResponse({ status: 200 })
  async findById(@Param('id') id: string) {
    return await this.markService.findById(id);
  }

  @Get()
  @ApiOperation({ summary: 'Lister toutes les marques' })
  @ApiResponse({ status: 200, type: [CreateProjectMarkDto] })
  async findAll() {
    return await this.markService.findAll();
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Supprimer une marque' })
  @ApiResponse({ status: 200, type: String })
  async delete(@Param('id') id: string) {
    return await this.markService.delete(id);
  }
}
