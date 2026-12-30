import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { RegisterDto } from './dtos/register.dto.js';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dtos/login.dto.js';
import { RefreshTokenDto } from './dtos/refresh-token-dto.js';
import { RegisterSwagger } from './swagger/register-swagger.js';
import { LoginSwagger } from './swagger/login-swagger.js';
import { RefreshTokenSwagger } from './swagger/refresh-token-swagger.js';
import { GetMeSwagger } from './swagger/get-me-swagger.js';
import { Public } from './decorators/public.decorator.js';
import { CurrentUser } from './decorators/current-user.decorator.js';
import type { JwtPayload } from './interfaces/jwt-payload.interface.js';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('register')
  @RegisterSwagger()
  async register(@Body() body: RegisterDto) {
    return await this.authService.register(body);
  }

  @Public()
  @Post('login')
  @LoginSwagger()
  async login(@Body() body: LoginDto) {
    return await this.authService.login(body);
  }

  @Public()
  @Post('refresh-token')
  @RefreshTokenSwagger()
  async refreshToken(@Body() body: RefreshTokenDto) {
    return await this.authService.refreshToken(body);
  }

  @Get('me')
  @GetMeSwagger()
  async getMe(@CurrentUser() currentUser: JwtPayload) {
    return await this.authService.getMe(currentUser);
  }
}
