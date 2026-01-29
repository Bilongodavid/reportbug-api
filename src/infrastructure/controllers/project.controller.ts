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
import { ProjectService } from '../services/project.service';
import { CreateProjectDto, UpdateProjectDto } from '../dto/project.dto';
import { ProjectModel } from 'src/domain/models/project.model';

@ApiTags('Projets')
@Controller('projects')
export class ProjectController {
  constructor(private readonly projectService: ProjectService) {}

  @Post()
  @ApiOperation({ summary: 'Créer un nouveau projet' })
  @ApiResponse({ status: 201 })
  async create(@Body() dto: CreateProjectDto) {
    const project = new ProjectModel();
    Object.assign(project, dto);
    return await this.projectService.create(project);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Mettre à jour un projet existant' })
  @ApiResponse({ status: 200 })
  async update(@Param('id') id: string, @Body() dto: UpdateProjectDto) {
    const project = new ProjectModel();
    Object.assign(project, dto);
    return await this.projectService.update(id, project);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtenir un projet par ID' })
  @ApiResponse({ status: 200 })
  async findById(@Param('id') id: string) {
    return await this.projectService.findById(id);
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les projets' })
  @ApiResponse({ status: 200, type: [CreateProjectDto] })
  async findAll() {
    return await this.projectService.findAll();
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Supprimer un projet' })
  @ApiResponse({ status: 200, type: String })
  async delete(@Param('id') id: string) {
    return await this.projectService.delete(id);
  }

  @Put(':id/activate')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Activer un projet' })
  @ApiResponse({ status: 200 })
  async activate(@Param('id') id: string) {
    return await this.projectService.activate(id);
  }

  @Put(':id/deactivate')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Désactiver un projet' })
  @ApiResponse({ status: 200 })
  async deactivate(@Param('id') id: string) {
    return await this.projectService.deactivate(id);
  }

  @Put(':id/toggle-status')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Basculer le statut actif/inactif d’un projet' })
  @ApiResponse({ status: 200 })
  async toggleStatus(@Param('id') id: string) {
    return await this.projectService.toggleStatus(id);
  }
}
