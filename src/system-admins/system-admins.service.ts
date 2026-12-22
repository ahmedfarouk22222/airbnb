import { Injectable, OnModuleInit } from '@nestjs/common';
import { QueryFilter } from 'mongoose';
import { InitializeSystemAdminUseCase } from './use-cases/init-system-amin-use.case-.js';
import { FindOneSystemAdminUseCase } from './use-cases/find-one-system-admin.usecase.js';
import { SystemAdmin } from './schemas/system-admins.schema.js';

@Injectable()
export class SystemAdminsService implements OnModuleInit {
  constructor(
    private readonly initializeSystemAdminUseCase: InitializeSystemAdminUseCase,
    private readonly findOneSystemAdminUseCase: FindOneSystemAdminUseCase,
  ) {}
  async onModuleInit() {
    await this.initializeSystemAdminUseCase.execute();
  }
  async findOne(queryFilter: QueryFilter<SystemAdmin>) {
    return this.findOneSystemAdminUseCase.execute(queryFilter);
  }
}
