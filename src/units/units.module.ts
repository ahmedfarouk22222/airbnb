import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ModelNames } from '../common/data-access/model-names.enum.js';
import { CitiesModule } from '../cities/cities.module.js';
import { CountriesModule } from '../countries/countries.module.js';
import { UnitCategoriesModule } from '../unit-categories/unit-categories.module.js';
import { UsersModule } from '../users/users.module.js';
import { UnitSchema } from './schemas/unit-schema.js';
import { UnitsService } from './units.service.js';
import { UnitsController } from './units.controller.js';
import { UnitRepository } from './repository/unit-repository.js';
import { UnitValidationUseCase } from './use-cases/unit-validation-usecase.js';
import { CreateUnitUseCase } from './use-cases/create-unit-usecase.js';
import { UpdateUnitUseCase } from './use-cases/update-unit-usecase.js';
import { FindAllUnitsUseCase } from './use-cases/find-all-units-usecase.js';
import { FindUnitByIdUseCase } from './use-cases/find-unit-by-id-usecase.js';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: ModelNames.UNITS, schema: UnitSchema }]),
    CountriesModule,
    CitiesModule,
    UnitCategoriesModule,
    UsersModule,
  ],
  providers: [
    UnitsService,
    UnitRepository,
    UnitValidationUseCase,
    CreateUnitUseCase,
    UpdateUnitUseCase,
    FindAllUnitsUseCase,
    FindUnitByIdUseCase,
  ],
  controllers: [UnitsController],
})
export class UnitsModule {}
