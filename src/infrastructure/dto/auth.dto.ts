import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';
import { UserRole } from 'src/domain/models/user.model';

export class LoginDto {
  @ApiProperty({
    example: 'davidlecodeur@gmail.com',
    description: "L'email de l'utilisateur",
  })
  @IsNotEmpty({ message: "L'adresse email est obligatoire." })
  @IsEmail({}, { message: "Le format de l'adresse email est invalide." })
  email: string;

  @ApiProperty({
    example: 'password123',
    description: 'Le mot de passe',
  })
  @IsNotEmpty({ message: 'Le mot de passe est obligatoire.' })
  @MinLength(6, {
    message: 'Le mot de passe doit contenir au moins 6 caractères.',
  })
  password: string;
}

export class RegisterUserDto extends LoginDto {
  @ApiProperty({ example: 'Jean' })
  @IsString({ message: 'Le prénom doit être une chaîne de caractères.' })
  @IsNotEmpty({ message: 'Le prénom est obligatoire.' })
  firstName: string;

  @ApiProperty({ example: 'Dupont' })
  @IsString({ message: 'Le nom doit être une chaîne de caractères.' })
  @IsNotEmpty({ message: 'Le nom est obligatoire.' })
  lastName: string;

  @ApiProperty({ example: '0612345678' })
  @IsNotEmpty({ message: 'Le numéro de téléphone est obligatoire.' })
  phone: string;
}

export class CreateUserDto extends RegisterUserDto {
  @ApiProperty({ enum: UserRole, default: UserRole.USER })
  @IsEnum(UserRole, { message: 'Le rôle séléctionné est invalide.' })
  @IsOptional()
  role?: UserRole;
}

export class RefreshTokenDto {
  @ApiProperty({
    description: 'Le refresh token pour obtenir un nouveau access token',
  })
  @IsNotEmpty({ message: 'Le refresh token est requis.' })
  @IsString({
    message: 'Le refresh token doit être une chaîne de caractères valide.',
  })
  refresh_token: string;
}

export class ActivateAccountDto {
  @ApiProperty({
    example: 'davidlecodeur@gmail.com',
    description: "L'email de l'utilisateur",
  })
  @IsNotEmpty({ message: "L'adresse email est obligatoire." })
  @IsEmail({}, { message: "Le format de l'adresse email est invalide." })
  email: string;

  @ApiProperty({
    example: 'nn8vuf',
    description: "L'otp de l'utilisateur",
  })
  @IsNotEmpty({ message: "L'otp est obligatoire." })
  @IsString({
    message: "L'otp  doit être une chaîne de caractères valide.",
  })
  otp: string;
}
export class ForgotPasswordDto {
  @ApiProperty({
    example: 'davidlecodeur@gmail.com',
    description: "L'email de l'utilisateur",
  })
  @IsNotEmpty({ message: "L'adresse email est obligatoire." })
  @IsEmail({}, { message: "Le format de l'adresse email est invalide." })
  email: string;
}
export class ResendOtpDto {
  @ApiProperty({
    example: 'davidlecodeur@gmail.com',
    description: "L'email de l'utilisateur",
  })
  @IsNotEmpty({ message: "L'adresse email est obligatoire." })
  @IsEmail({}, { message: "Le format de l'adresse email est invalide." })
  email: string;
}
export class VerifyOtpdDto {
  @ApiProperty({
    example: 'davidlecodeur@gmail.com',
    description: "L'email de l'utilisateur",
  })
  @IsNotEmpty({ message: "L'adresse email est obligatoire." })
  @IsEmail({}, { message: "Le format de l'adresse email est invalide." })
  email: string;

  @IsNotEmpty({ message: "L'otp est obligatoire." })
  @IsString({
    message: "L'otp  doit être une chaîne de caractères valide.",
  })
  otp: string;
}

export class ResetPasswordDto {
  @ApiProperty({
    example: 'davidlecodeur@gmail.com',
    description: "L'email de l'utilisateur",
  })
  @IsNotEmpty({ message: "L'adresse email est obligatoire." })
  @IsEmail({}, { message: "Le format de l'adresse email est invalide." })
  email: string;

  @IsNotEmpty({ message: "L'otp est obligatoire." })
  @IsString({
    message: "L'otp  doit être une chaîne de caractères valide.",
  })
  otp: string;

  @ApiProperty({
    example: 'password123',
    description: 'Le mot de passe',
  })
  @IsNotEmpty({ message: 'Le mot de passe est obligatoire.' })
  @MinLength(6, {
    message: 'Le mot de passe doit contenir au moins 6 caractères.',
  })
  password: string;
}
