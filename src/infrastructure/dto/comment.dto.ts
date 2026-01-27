import { IsString, IsNotEmpty, ValidateNested } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCommentDto {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  @IsString()
  @IsNotEmpty()
  markId: string;

  @ApiProperty({ example: 'Ce bug a été corrigé dans la dernière version' })
  @IsString()
  @IsNotEmpty()
  content: string;
}
