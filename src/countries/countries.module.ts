import { Module } from '@nestjs/common';
import { CountriesService } from './countries.service.js';
import { CountriesController } from './countries.controller.js';
import { MongooseModule } from '@nestjs/mongoose';
import { Country, CountrySchema } from './schemas/countru-schema.js';
import { CreateCountryUseCase } from './use-cases/create-country-usecase.js';
import { FindCountryByIdUseCase } from './use-cases/find-country-by-id-usecase.js';
import { FindAllCountriesUseCase } from './use-cases/find-all-countries-usecase.js';
import { SoftDeleteUseCase } from './use-cases/soft-delete-country-use-case.js';
import { UpdateCountryUseCase } from './use-cases/update-country-usecase.js';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Country.name, schema: CountrySchema }]),
  ],
  providers: [
    CountriesService,
    CreateCountryUseCase,
    FindCountryByIdUseCase,
    FindAllCountriesUseCase,
    SoftDeleteUseCase,
    UpdateCountryUseCase,
  ],
  controllers: [CountriesController],
})
export class CountriesModule {}
