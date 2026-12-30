import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ModelNames } from '../common/data-access/model-names.enum.js';
import { CountriesModule } from '../countries/countries.module.js';
import { CitySchema } from './schemas/city-schema.js';
import { CitiesService } from './cities.service.js';
import { CitiesController } from './cities.controller.js';
import { CityRepository } from './repository/city-repository.js';
import { CreateCityUseCase } from './use-cases/create-city-usecase.js';
import { FindCityByIdUseCase } from './use-cases/find-city-by-id-usecase.js';
import { FindAllCitiesUseCase } from './use-cases/find-all-cities-usecase.js';
import { UpdateCityUseCase } from './use-cases/update-city-usecase.js';
import { SoftDeleteCityUseCase } from './use-cases/soft-delete-city-usecase.js';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: ModelNames.CITIES, schema: CitySchema }]),
    CountriesModule,
  ],
  providers: [
    CitiesService,
    CityRepository,
    CreateCityUseCase,
    FindCityByIdUseCase,
    FindAllCitiesUseCase,
    UpdateCityUseCase,
    SoftDeleteCityUseCase,
  ],
  controllers: [CitiesController],
  exports: [CitiesService],
})
export class CitiesModule {}
