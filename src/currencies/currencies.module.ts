import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ModelNames } from '../common/data-access/model-names.enum.js';
import { CurrencySchema } from './schemas/currency-schema.js';
import { CurrenciesService } from './currencies.service.js';
import { CurrenciesController } from './currencies.controller.js';
import { CurrencyRepository } from './repository/currency-repository.js';
import { CreateCurrencyUseCase } from './use-cases/create-currency-usecase.js';
import { FindCurrencyByIdUseCase } from './use-cases/find-currency-by-id-usecase.js';
import { FindAllCurrenciesUseCase } from './use-cases/find-all-currencies-usecase.js';
import { UpdateCurrencyUseCase } from './use-cases/update-currency-usecase.js';
import { SoftDeleteCurrencyUseCase } from './use-cases/soft-delete-currency-usecase.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ModelNames.CURRENCIES, schema: CurrencySchema },
    ]),
  ],
  providers: [
    CurrenciesService,
    CurrencyRepository,
    CreateCurrencyUseCase,
    FindCurrencyByIdUseCase,
    FindAllCurrenciesUseCase,
    UpdateCurrencyUseCase,
    SoftDeleteCurrencyUseCase,
  ],
  controllers: [CurrenciesController],
  exports: [CurrenciesService],
})
export class CurrenciesModule {}
