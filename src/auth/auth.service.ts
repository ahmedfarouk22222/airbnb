import { ForbiddenException, Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import { RegisterDto } from './dtos/register.dto.js';
import { CreateUserDto } from '../users/dtos/create-user-dto.js';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dtos/login.dto.js';
import { BadRequestException } from '../common/error-handling/custom-exceptions/bad-request-exception.js';
import { I18nService } from 'nestjs-i18n';
import * as becrypt from 'bcryptjs';
import { InjectModel } from '@nestjs/mongoose';
import { RefreshToken } from './schemas/refresh-token-schema.js';
import { Model } from 'mongoose';
import { ConfigService } from '@nestjs/config';
import { EnvironmentInterface } from '../common/configuration/env.interface.js';
import { after } from 'node:test';
import { RefreshTokenDto } from './dtos/refresh-token-dto.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly I18n: I18nService,
    private readonly configService: ConfigService<EnvironmentInterface>,
    @InjectModel(RefreshToken.name)
    private refreshTokenModel: Model<RefreshToken>,
  ) {}
  async register(body: RegisterDto) {
    const createUserDto: CreateUserDto = { ...body };
    const createdUser = await this.usersService.create(createUserDto);
    const accessToken = await this.generateToken(createdUser.id.toString());
    return accessToken;
  }
  async login(body: LoginDto) {
    const user = await this.usersService.findOne({ email: body.email });
    if (!user) {
      throw new BadRequestException(
        this.I18n.translate('auth.InvalidCredentials'),
      );
    }
    const isPasswordMatched = await becrypt.compare(
      body.password,
      user.password,
    );
    if (!isPasswordMatched) {
      throw new BadRequestException(
        this.I18n.translate('auth.InvalidCredentials'),
      );
    }
    const accessToken = await this.generateToken(user.id.toString());
    return accessToken;
  }
  private async generateToken(userId: string) {
    const accessToken = await this.jwtService.signAsync({ userId });
    const refreshToken = await this.jwtService.signAsync(
      { userId, type: 'refresh' },
      { expiresIn: this.configService.getOrThrow('Refresh_token_expiration') },
    );
    const hashedRefreshToken = await becrypt.hash(refreshToken, 10);
    await this.refreshTokenModel.findOneAndUpdate(
      { userId },
      { refreshToken: hashedRefreshToken },
      { returnDocument: 'after', upsert: true },
    );
    return { accessToken, refreshToken };
  }
  async refreshToken(body: RefreshTokenDto) {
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
    return await this.generateToken(refreshTokenDoc.userId);
  }
}
