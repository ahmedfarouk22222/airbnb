import { Injectable } from '@nestjs/common';
import { RegisterDto } from './dtos/register.dto.js';
import { LoginDto } from './dtos/login.dto.js';
import { RefreshTokenDto } from './dtos/refresh-token-dto.js';
import { RegisterUseCase } from './use-cases/register.usecase.js';
import { LoginUseCase } from './use-cases/login-use-case.js';
import { GenerateTokenUseCase } from './use-cases/generate-tokens-use-case.js';
import { RefreshTokenUseCase } from './use-cases/refreshtoken.usecase.js';
import { JwtPayload } from './interfaces/jwt-payload.interface.js';
import { GetMeUseCase } from './use-cases/get-me.usecase.js';
@Injectable()
export class AuthService {
  constructor(
    private readonly registerUseCase: RegisterUseCase,
    private readonly loginUseCase: LoginUseCase,
    private readonly generateTokenUseCase: GenerateTokenUseCase,
    private readonly refreshTokenUseCase: RefreshTokenUseCase,
    private readonly getMeUseCase: GetMeUseCase,
  ) {}

  async register(body: RegisterDto) {
    return this.registerUseCase.execute(body);
  }
  async login(body: LoginDto) {
    return this.loginUseCase.execute(body);
  }

  private async generateToken(jwtPayload: JwtPayload) {
    return this.generateTokenUseCase.execute(jwtPayload);
  }
  async refreshToken(body: RefreshTokenDto) {
    return this.refreshTokenUseCase.execute(body);
  }
  async getMe(currentUser: JwtPayload) {
    return this.getMeUseCase.execute(currentUser);
  }
}
