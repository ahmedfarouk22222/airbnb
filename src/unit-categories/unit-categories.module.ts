import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ModelNames } from '../common/data-access/model-names.enum.js';
import { UnitCategorySchema } from './schemas/unit-category-schema.js';
import { UnitCategoriesService } from './unit-categories.service.js';
import { UnitCategoriesController } from './unit-categories.controller.js';
import { UnitCategoryRepository } from './repository/unit-category-repository.js';
import { CreateUnitCategoryUseCase } from './use-cases/create-unit-category-usecase.js';
import { FindUnitCategoryByIdUseCase } from './use-cases/find-unit-category-by-id-usecase.js';
import { FindAllUnitCategoriesUseCase } from './use-cases/find-all-unit-categories-usecase.js';
import { UpdateUnitCategoryUseCase } from './use-cases/update-unit-category-usecase.js';
import { SoftDeleteUnitCategoryUseCase } from './use-cases/soft-delete-unit-category-usecase.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ModelNames.UNIT_CATEGORIES, schema: UnitCategorySchema },
    ]),
  ],
  providers: [
    UnitCategoriesService,
    UnitCategoryRepository,
    CreateUnitCategoryUseCase,
    FindUnitCategoryByIdUseCase,
    FindAllUnitCategoriesUseCase,
    UpdateUnitCategoryUseCase,
    SoftDeleteUnitCategoryUseCase,
  ],
  controllers: [UnitCategoriesController],
  exports: [UnitCategoriesService],
})
export class UnitCategoriesModule {}
