import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  IsUrl,
  MaxLength,
} from 'class-validator';
import { BugCategory } from 'src/domain/enums/bug-category.enum';

export class CreateProjectMarkDto {
  @ApiProperty({ description: 'ID du projet', example: 'uuid-project' })
  @IsUUID('4', { message: "L'identifiant du projet doit être un UUID valide" })
  projectId: string;

  @ApiProperty({
    description: 'URL de la page marquée',
    example: 'https://site.com/page',
  })
  @IsUrl({}, { message: "L'URL doit être valide" })
  url: string;

  @ApiProperty({ description: 'Position X du mark', example: 120.5 })
  @IsNumber({}, { message: 'La position X doit être un nombre' })
  x: number;

  @ApiProperty({ description: 'Position Y du mark', example: 340.8 })
  @IsNumber({}, { message: 'La position Y doit être un nombre' })
  y: number;

  @ApiProperty({
    description: 'Catégorie du mark',
    enum: BugCategory,
    example: BugCategory.BUG,
  })
  @IsEnum(BugCategory, {
    message:
      'La catégorie doit être : bug, ui_ux, content, performance ou improvement',
  })
  category: BugCategory;

  // ===== ANCRAGE BASIQUE =====

  @ApiPropertyOptional({ description: 'Sélecteur CSS principal' })
  @IsOptional()
  @IsString({ message: 'Le selector doit être une chaîne de caractères' })
  selector?: string;

  @ApiPropertyOptional({ description: 'Identifiant du marqueur' })
  @IsOptional()
  @IsString({ message: 'Le markerId doit être une chaîne de caractères' })
  @MaxLength(100, {
    message: 'Le markerId ne doit pas dépasser 100 caractères',
  })
  markerId?: string;

  @ApiPropertyOptional({ description: 'Offset X relatif' })
  @IsOptional()
  @IsNumber({}, { message: "L'offset X relatif doit être un nombre" })
  relativeOffsetX?: number;

  @ApiPropertyOptional({ description: 'Offset Y relatif' })
  @IsOptional()
  @IsNumber({}, { message: "L'offset Y relatif doit être un nombre" })
  relativeOffsetY?: number;

  // ===== ANCRAGE ENRICHI =====

  @ApiPropertyOptional({
    description: 'Sélecteurs parents (chemin DOM)',
    type: [String],
  })
  @IsOptional()
  parentSelectors?: string[];

  @ApiPropertyOptional({ description: 'Texte visible associé' })
  @IsOptional()
  @IsString({ message: 'Le textContent doit être une chaîne de caractères' })
  @MaxLength(50, {
    message: 'Le textContent ne doit pas dépasser 50 caractères',
  })
  textContent?: string;

  @ApiPropertyOptional({ description: 'Classes CSS associées' })
  @IsOptional()
  @IsString({ message: 'La className doit être une chaîne de caractères' })
  className?: string;

  @ApiPropertyOptional({
    description: 'Attributs data-* sous forme clé/valeur',
    example: { 'data-id': '123' },
  })
  @IsOptional()
  dataAttributes?: Record<string, string>;
}

export class UpdateProjectMarkDto extends PartialType(CreateProjectMarkDto) {}
