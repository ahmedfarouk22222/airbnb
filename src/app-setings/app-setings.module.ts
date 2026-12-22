import { Module } from '@nestjs/common';
import { AppSetingsService } from './app-setings.service.js';
import { AppSetingsController } from './app-setings.controller.js';
import { MongooseModule } from '@nestjs/mongoose';
import { ModelNames } from '../common/data-access/model-names.enum.js';
import { AppSetingsSchema } from './schemas/app-setings-schema.js';
import { AppSetingsRepository } from './repository/app-setings-repo.js';
import { UpsertAppSetingUseCase } from './use-cases/upsert-app-setings.usecase.js';
@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ModelNames.APPSETINGS, schema: AppSetingsSchema },
    ]),
  ],
  providers: [AppSetingsService, AppSetingsRepository, UpsertAppSetingUseCase],
  controllers: [AppSetingsController],
})
export class AppSetingsModule {}
