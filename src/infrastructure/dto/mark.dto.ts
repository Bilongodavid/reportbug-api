import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsEnum,
  IsUrl,
  IsOptional,
  ValidateNested,
  IsObject,
  IsArray,
  MaxLength,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { BugCategory } from 'src/domain/enums/bug-category.enum';

export class CreateMarkDto {
  @ApiProperty({ example: 'POC-MARKER-KEY-12345' })
  @IsString()
  @IsNotEmpty()
  projectId: string;

  @ApiProperty({ example: 'https://example.com/page' })
  @IsUrl()
  @IsNotEmpty()
  url: string;

  @ApiProperty({ example: 150.5, description: 'Position X absolue' })
  @IsNumber()
  @IsNotEmpty()
  x: number;

  @ApiProperty({ example: 200.75, description: 'Position Y absolue' })
  @IsNumber()
  @IsNotEmpty()
  y: number;

  @ApiProperty({
    example: 'Le bouton ne fonctionne pas correctement',
    description: 'Description du bug',
  })
  @IsString()
  @IsNotEmpty()
  comment: string;

  @ApiProperty({
    enum: BugCategory,
    example: BugCategory.BUG,
    description: 'Catégorie du bug',
  })
  @IsEnum(BugCategory)
  @IsNotEmpty()
  category: BugCategory;

  // ===== ANCRAGE BASIQUE =====
  @ApiPropertyOptional({ example: 'button.submit-btn' })
  @IsString()
  @IsOptional()
  selector?: string;

  @ApiPropertyOptional({ example: 'marker-abc123' })
  @IsString()
  @IsOptional()
  @MaxLength(100)
  markerId?: string;

  @ApiPropertyOptional({ example: 10.5 })
  @IsNumber()
  @IsOptional()
  relativeOffsetX?: number;

  @ApiPropertyOptional({ example: 15.2 })
  @IsNumber()
  @IsOptional()
  relativeOffsetY?: number;

  // ===== ANCRAGE ENRICHI v2 =====
  @ApiPropertyOptional({
    example: ['div.container', 'section.main', 'button.submit'],
    description: 'Liste des sélecteurs parents (max 3 niveaux)',
  })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  parentSelectors?: string[];

  @ApiPropertyOptional({
    example: 'Envoyer le formulaire',
    description: "50 premiers caractères du texte de l'élément",
  })
  @IsString()
  @IsOptional()
  @MaxLength(50)
  textContent?: string;

  @ApiPropertyOptional({ example: 'btn btn-primary active' })
  @IsString()
  @IsOptional()
  className?: string;

  @ApiPropertyOptional({
    example: { 'data-id': '123', 'data-action': 'submit' },
    description: "Tous les data-* attributes de l'élément",
  })
  @IsObject()
  @IsOptional()
  dataAttributes?: Record<string, string>;
}

