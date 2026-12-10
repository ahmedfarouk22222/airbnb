import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import { RegisterDto } from './dtos/register.dto.js';
import { CreateUserDto } from '../users/dtos/create-user-dto.js';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dtos/login.dto.js';
import { BadRequestException } from '../common/error-handling/custom-exceptions/bad-request-exception.js';
import { I18nService } from 'nestjs-i18n';
import * as becrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly I18n: I18nService,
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
    return { accessToken };
  }
}
