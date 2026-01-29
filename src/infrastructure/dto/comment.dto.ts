import { IsString, IsNotEmpty, ValidateNested, IsUUID } from 'class-validator';
import { ApiProperty, PartialType } from '@nestjs/swagger';

export class CreateMarkCommentDto {
  @ApiProperty({ description: 'ID du mark', example: 'uuid-mark' })
  @IsUUID('4', { message: "L'ID du mark doit être un UUID valide" })
  markId: string;

  @ApiProperty({
    description: 'Contenu du commentaire',
    example: 'Super travail !',
  })
  @IsString({ message: 'Le contenu doit être une chaîne de caractères' })
  @IsNotEmpty({ message: 'Le contenu du commentaire ne peut pas être vide' })
  content: string;
}

export class UpdateMarkCommentDto extends PartialType(CreateMarkCommentDto) {}
