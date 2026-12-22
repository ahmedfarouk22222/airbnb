import { Injectable } from '@nestjs/common';
import { BadRequestException } from '../../common/error-handling/custom-exceptions/bad-request-exception.js';
import { UsersService } from '../../users/users.service.js';
import { LoginDto } from '../dtos/login.dto.js';
import { I18nService } from 'nestjs-i18n';
import { GenerateTokenUseCase } from './generate-tokens-use-case.js';
import * as becrypt from 'bcryptjs';
@Injectable()
export class LoginAsUserUseCase {
  constructor(
    private readonly usersService: UsersService,
    private readonly I18n: I18nService,
    private readonly generateTokenUseCase: GenerateTokenUseCase,
  ) {}
  async execute(body: LoginDto) {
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
    const accessToken = await this.generateTokenUseCase.execute({
      id: user._id.toString(),
      role: body.role,
    });
    return accessToken;
  }
}
