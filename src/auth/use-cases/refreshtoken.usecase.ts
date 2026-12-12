import {
  BadRequestException,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { RefreshTokenDto } from '../dtos/refresh-token-dto.js';
import { JwtService } from '@nestjs/jwt';
import { RefreshToken } from '../schemas/refresh-token-schema.js';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as becrypt from 'bcryptjs';
import { GenerateTokenUseCase } from './generate-tokens-use-case.js';
import { I18nService } from 'nestjs-i18n';

@Injectable()
export class RefreshTokenUseCase {
  constructor(
    @InjectModel(RefreshToken.name)
    private refreshTokenModel: Model<RefreshToken>,
    private readonly jwtService: JwtService,
    private readonly generateTokenUseCase: GenerateTokenUseCase,
    private readonly I18n: I18nService,
  ) {}
  async execute(body: RefreshTokenDto) {
    type refreshTokenPayload = { userId: string; type: string };

    const decodeToken = await this.jwtService.verifyAsync<refreshTokenPayload>(
      body.refreshToken,
    );
    if (decodeToken.type != 'refresh') {
      throw new BadRequestException('Invalid Token ');
    }
    const refreshTokenDoc = await this.refreshTokenModel.findOne({
      userId: decodeToken.userId,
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
    return await this.generateTokenUseCase.execute(refreshTokenDoc.userId);
  }
}
