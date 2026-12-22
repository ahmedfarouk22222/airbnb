import { Injectable } from '@nestjs/common';
import { LoginDto } from '../dtos/login.dto.js';
import { Roles } from '../../common/constant/roles.constant.js';
import { LoginAsUserUseCase } from './login-as-user.usecase.js';
import { LoginAsSystemAdminUseCase } from './login-as-system-admin.usecase.js';
@Injectable()
export class LoginUseCase {
  constructor(
    private readonly loginAsUserUseCase: LoginAsUserUseCase,
    private readonly loginAsSystemAdminUseCase: LoginAsSystemAdminUseCase,
  ) {}
  async execute(body: LoginDto) {
    if (body.role === Roles.USER) {
      return this.loginAsUserUseCase.execute(body);
    }
    return this.loginAsSystemAdminUseCase.execute(body);
  }
}
