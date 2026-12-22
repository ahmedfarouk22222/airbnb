import { Injectable } from '@nestjs/common';
import { SystemAdminRepository } from '../repository/system-admin.repository.js';
import { ConfigService } from '@nestjs/config';
import {
  EnvironmentInterface,
  ISystemAdmin,
} from '../../common/configuration/env.interface.js';
import * as becrypt from 'bcryptjs';

@Injectable()
export class InitializeSystemAdminUseCase {
  constructor(
    private readonly systemAdminRepository: SystemAdminRepository,
    private readonly configService: ConfigService<EnvironmentInterface>,
  ) {}
  async execute() {
    const { name, email, password } =
      this.configService.getOrThrow<ISystemAdmin>('systemAdmin');

    const existingSystemAdmin = await this.systemAdminRepository.findOne({
      email,
    });
    if (existingSystemAdmin) {
      return;
    }
    const hashedPassword = await becrypt.hash(password, 10);
    await this.systemAdminRepository.create({
      name,
      email,
      password: hashedPassword,
    });
  }
}
