import {
  BadRequestException,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { RefreshTokenDto } from '../dtos/refresh-token-dto.js';
import { JwtService } from '@nestjs/jwt';
import * as becrypt from 'bcryptjs';
import { GenerateTokenUseCase } from './generate-tokens-use-case.js';
import { I18nService } from 'nestjs-i18n';
import { RefreshTokenRepository } from '../repository/refresh-token-repository.js';
import { Roles } from '../../common/constant/roles.constant.js';

@Injectable()
export class RefreshTokenUseCase {
  constructor(
    private readonly refreshTokenRepository: RefreshTokenRepository,
    private readonly jwtService: JwtService,
    private readonly generateTokenUseCase: GenerateTokenUseCase,
    private readonly I18n: I18nService,
  ) {}
  async execute(body: RefreshTokenDto) {
    type refreshTokenPayload = {
      payload: { userId: string; role: Roles };
      type: string;
    };

    const decodeToken = await this.jwtService.verifyAsync<refreshTokenPayload>(
      body.refreshToken,
    );
    if (decodeToken.type != 'refresh') {
      throw new BadRequestException('Invalid Token ');
    }
    const refreshTokenDoc = await this.refreshTokenRepository.findOne({
      userId: decodeToken.payload.userId,
    });
    if (!refreshTokenDoc) {
      throw new ForbiddenException('Invalid Token ');
    }
    const isTokenMatched = await becrypt.compare(
      body.refreshToken,
      refreshTokenDoc.refreshToken,
    );
    if (!isTokenMatched) {
      throw new BadRequestException(
        this.I18n.translate('auth.InvalidCredentials'),
      );
    }
    return await this.generateTokenUseCase.execute({
      id: refreshTokenDoc.userId,
      role: decodeToken.payload.role,
    });
  }
}
