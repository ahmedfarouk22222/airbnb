import { Module } from '@nestjs/common';
import { SystemAdminsService } from './system-admins.service.js';
import { MongooseModule } from '@nestjs/mongoose';
import { ModelNames } from '../common/data-access/model-names.enum.js';
import { SystemAminSchema } from './schemas/system-admins.schema.js';
import { SystemAdminRepository } from './repository/system-admin.repository.js';
import { InitializeSystemAdminUseCase } from './use-cases/init-system-amin-use.case-.js';
import { FindOneSystemAdminUseCase } from './use-cases/find-one-system-admin.usecase.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ModelNames.SYSTEMADMINS, schema: SystemAminSchema },
    ]),
  ],
  providers: [
    SystemAdminsService,
    SystemAdminRepository,
    InitializeSystemAdminUseCase,
    FindOneSystemAdminUseCase,
  ],
  exports: [SystemAdminsService],
})
export class SystemAdminsModule {}
