import { Injectable } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { QueryFilter } from 'mongoose';
import { UnitCategory } from '../schemas/unit-category-schema.js';
import { ResponseUnitCategoryDto } from '../dtos/response-unit-category-dto.js';
import { FindAllUnitCategoriesDto } from '../dtos/find-all-unit-categories.dto.js';
import { UnitCategoryRepository } from '../repository/unit-category-repository.js';
import { PaginatedResult } from '../../common/data-access/base-repository.js';
@Injectable()
export class FindAllUnitCategoriesUseCase {
  constructor(
    private readonly unitCategoryRepository: UnitCategoryRepository,
  ) {}
  async execute(
    query: FindAllUnitCategoriesDto,
  ): Promise<PaginatedResult<ResponseUnitCategoryDto>> {
    const matchQuery: QueryFilter<UnitCategory> = { isDeleted: false };
    if (query?.name) {
      matchQuery.name = { $regex: query.name, $options: 'i' };
    }
    const result = await this.unitCategoryRepository.findPaginated(matchQuery, {
      page: query?.page,
      limit: query?.limit,
      ignoreLimit: query?.ignoreLimit,
    });
    const unitCategories = plainToInstance(
      ResponseUnitCategoryDto,
      result.data,
    );
    return new PaginatedResult(
      unitCategories,
      result.totalCount,
      result.page,
      result.limit,
    );
  }
}
