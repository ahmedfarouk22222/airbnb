import { Injectable } from '@nestjs/common';
import { I18nService } from 'nestjs-i18n';
import { Roles } from '../../common/constant/roles.constant.js';
import { NotFoundException } from '../../common/error-handling/custom-exceptions/not-found-exception.js';
import { SystemAdminsService } from '../../system-admins/system-admins.service.js';
import { UsersService } from '../../users/users.service.js';
import { JwtPayload } from '../interfaces/jwt-payload.interface.js';

@Injectable()
export class GetMeUseCase {
  constructor(
    private readonly usersService: UsersService,
    private readonly systemAdminsService: SystemAdminsService,
    private readonly I18n: I18nService,
  ) {}

  async execute(currentUser: JwtPayload) {
    const account =
      currentUser.role === Roles.SYSTEM_ADMIN
        ? await this.systemAdminsService.findOne({ _id: currentUser.id })
        : await this.usersService.findOne({ _id: currentUser.id });

    if (!account) {
      throw new NotFoundException(this.I18n.translate('auth.AccountNotFound'));
    }

    // Never return the password hash
    const { password: _password, ...accountWithoutPassword } = account;
    return { ...accountWithoutPassword, role: currentUser.role };
  }
}
