import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { EnvironmentInterface } from '../../common/configuration/env.interface.js';
import * as becrypt from 'bcryptjs';
import { RefreshTokenRepository } from '../repository/refresh-token-repository.js';

@Injectable()
export class GenerateTokenUseCase {
  constructor(
    private readonly refreshTokenRepository: RefreshTokenRepository,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService<EnvironmentInterface>,
  ) {}
  async execute(userId: string) {
    const accessToken = await this.jwtService.signAsync({ userId });
    const refreshToken = await this.jwtService.signAsync(
      { userId, type: 'refresh' },
      { expiresIn: this.configService.getOrThrow('Refresh_token_expiration') },
    );
    const hashedRefreshToken = await becrypt.hash(refreshToken, 10);
    await this.refreshTokenRepository.findOneAndUpdate(
      { userId },
      { refreshToken: hashedRefreshToken },
      { upsert: true },
    );
    return { accessToken, refreshToken };
  }
}
