import { Injectable } from '@nestjs/common';
import { BadRequestException } from '../../common/error-handling/custom-exceptions/bad-request-exception.js';
import { LoginDto } from '../dtos/login.dto.js';
import { I18nService } from 'nestjs-i18n';
import { GenerateTokenUseCase } from './generate-tokens-use-case.js';
import * as becrypt from 'bcryptjs';
import { SystemAdminsService } from '../../system-admins/system-admins.service.js';
@Injectable()
export class LoginAsSystemAdminUseCase {
  constructor(
    private readonly systemAdminsService: SystemAdminsService,
    private readonly I18n: I18nService,
    private readonly generateTokenUseCase: GenerateTokenUseCase,
  ) {}
  async execute(body: LoginDto) {
    const systemAdmin = await this.systemAdminsService.findOne({
      email: body.email,
    });
    if (!systemAdmin) {
      throw new BadRequestException(
        this.I18n.translate('auth.InvalidCredentials'),
      );
    }
    const isPasswordMatched = await becrypt.compare(
      body.password,
      systemAdmin.password,
    );
    if (!isPasswordMatched) {
      throw new BadRequestException(
        this.I18n.translate('auth.InvalidCredentials'),
      );
    }
    const tokens = await this.generateTokenUseCase.execute({
      id: systemAdmin._id.toString(),
      role: body.role,
    });
    return tokens;
  }
}
