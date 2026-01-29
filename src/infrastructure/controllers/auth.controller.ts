import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  Put,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AuthService } from '../services/auth.service';
import { Public } from '../security/decorator/pulic.decorator';
import {
  ActivateAccountDto,
  ForgotPasswordDto,
  LoginDto,
  RefreshTokenDto,
  RegisterUserDto,
  ResendOtpDto,
  ResetPasswordDto,
  VerifyOtpdDto,
} from '../dto/auth.dto';
import { UserMapper } from '../common/mappers/user.mapper';

@ApiTags('Authentification')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('register')
  @ApiOperation({ summary: "Inscription d'un nouvel utilisateur" })
  @ApiResponse({
    status: 201,
  })
  async register(@Body() dto: RegisterUserDto) {
    const user = UserMapper.toDomain(dto);
    return UserMapper.toPublicResponse(await this.authService.register(user));
  }

  @Public()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Connexion utilisateur et génération de tokens' })
  @ApiResponse({
    status: 200,
  })
  async login(@Body() dto: LoginDto) {
    const user = UserMapper.toDomain(dto);
    return UserMapper.toPublicResponse(await this.authService.login(user));
  }

  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Obtenir un nouveau access_token via le refresh_token',
  })
  @ApiResponse({
    status: 200,
  })
  async refresh(@Body() dto: RefreshTokenDto) {
    return UserMapper.toPublicResponse(
      await this.authService.refresh(dto.refresh_token),
    );
  }
  @Public()
  @Put('verify-otp')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Vérifier le code OTP reçu par email' })
  @ApiResponse({
    status: 200,
    type: Boolean,
  })
  async verifyOtp(@Body() dto: VerifyOtpdDto) {
    const user = UserMapper.toDomain(dto);
    return await this.authService.verifyOtp(user);
  }
  @Public()
  @Post('resend-otp')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Renvoyer un nouveau code OTP' })
  @ApiResponse({
    status: 200,
    type: String,
  })
  async resendOtp(@Body() dto: ResendOtpDto) {
    return await this.authService.resendOtp(dto.email);
  }

  @Public()
  @Post('forgot-password')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Demander une réinitialisation de mot de passe' })
  @ApiResponse({
    status: 200,
    type: String,
  })
  async forgotPassword(@Body() dto: ForgotPasswordDto) {
    return await this.authService.forgotPassword(dto.email);
  }
  @Public()
  @Put('reset-password')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Définir un nouveau mot de passe après OTP' })
  @ApiResponse({
    status: 200,
  })
  async resetPassword(@Body() dto: ResetPasswordDto) {
    const user = UserMapper.toDomain(dto);
    return UserMapper.toPublicResponse(
      await this.authService.resetPassword(user),
    );
  }

  @Public()
  @Post('activate')
  @ApiOperation({ summary: 'Activer le compte (Lien email)' })
  @HttpCode(HttpStatus.OK)
  @ApiResponse({
    status: 200,
  })
  async activateAccount(@Body() dto: ActivateAccountDto) {
    const user = UserMapper.toDomain(dto);
    return UserMapper.toPublicResponse(
      await this.authService.activateAccount(user),
    );
  }
}
