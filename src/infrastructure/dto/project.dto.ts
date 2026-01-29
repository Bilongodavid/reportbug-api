import {
  IsString,
  IsNotEmpty,
  IsBoolean,
  IsOptional,
  MaxLength,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';

export class CreateProjectDto {
  @ApiProperty({
    example: 'POC-MARKER-KEY-12345',
    description: 'Clé publique unique du projet pour le snippet',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  projectId: string;

  @ApiProperty({
    example: 'Mon App de Test Vue',
    description: 'Nom du projet',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  name: string;

  @ApiPropertyOptional({
    example: true,
    description: 'Statut actif du projet',
    default: true,
  })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
export class UpdateProjectDto extends PartialType(CreateProjectDto) {}
