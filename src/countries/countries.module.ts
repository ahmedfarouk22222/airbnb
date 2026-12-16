import { Module } from '@nestjs/common';
import { CountriesService } from './countries.service.js';
import { CountriesController } from './countries.controller.js';
import { MongooseModule } from '@nestjs/mongoose';
import { CountrySchema } from './schemas/countru-schema.js';
import { ModelNames } from '../common/data-access/model-names.enum.js';
import { CreateCountryUseCase } from './use-cases/create-country-usecase.js';
import { FindCountryByIdUseCase } from './use-cases/find-country-by-id-usecase.js';
import { FindAllCountriesUseCase } from './use-cases/find-all-countries-usecase.js';
import { SoftDeleteUseCase } from './use-cases/soft-delete-country-use-case.js';
import { UpdateCountryUseCase } from './use-cases/update-country-usecase.js';
import { CountryRepository } from './repository/country-repository.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ModelNames.COUNTRIES, schema: CountrySchema },
    ]),
  ],
  providers: [
    CountriesService,
    CreateCountryUseCase,
    FindCountryByIdUseCase,
    FindAllCountriesUseCase,
    SoftDeleteUseCase,
    UpdateCountryUseCase,
    CountryRepository,
  ],
  controllers: [CountriesController],
  exports: [CountriesService],
})
export class CountriesModule {}
