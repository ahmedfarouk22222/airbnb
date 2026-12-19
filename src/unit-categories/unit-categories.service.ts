import { Injectable } from '@nestjs/common';
import { CreateUnitCategoryUseCase } from './use-cases/create-unit-category-usecase.js';
import { FindUnitCategoryByIdUseCase } from './use-cases/find-unit-category-by-id-usecase.js';
import { FindAllUnitCategoriesUseCase } from './use-cases/find-all-unit-categories-usecase.js';
import { UpdateUnitCategoryUseCase } from './use-cases/update-unit-category-usecase.js';
import { SoftDeleteUnitCategoryUseCase } from './use-cases/soft-delete-unit-category-usecase.js';
import { CreateUnitCategoryDto } from './dtos/create-unit-category-dto.js';
import { UpdateUnitCategoryDto } from './dtos/update-unit-category-dto.js';
import { FindAllUnitCategoriesDto } from './dtos/find-all-unit-categories.dto.js';
@Injectable()
export class UnitCategoriesService {
  constructor(
    private readonly createUnitCategoryUseCase: CreateUnitCategoryUseCase,
    private readonly findUnitCategoryByIdUseCase: FindUnitCategoryByIdUseCase,
    private readonly findAllUnitCategoriesUseCase: FindAllUnitCategoriesUseCase,
    private readonly updateUnitCategoryUseCase: UpdateUnitCategoryUseCase,
    private readonly softDeleteUnitCategoryUseCase: SoftDeleteUnitCategoryUseCase,
  ) {}
  async create(body: CreateUnitCategoryDto) {
    return this.createUnitCategoryUseCase.execute(body);
  }
  async findById(id: string) {
    return this.findUnitCategoryByIdUseCase.execute(id);
  }
  async findAll(query: FindAllUnitCategoriesDto) {
    return this.findAllUnitCategoriesUseCase.execute(query);
  }
  async update(id: string, body: UpdateUnitCategoryDto) {
    return this.updateUnitCategoryUseCase.execute(id, body);
  }
  async deleteById(id: string) {
    return this.softDeleteUnitCategoryUseCase.execute(id);
  }
}
