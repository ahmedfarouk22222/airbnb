import { Injectable } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { QueryFilter } from 'mongoose';
import { PaginatedResult } from '../../common/data-access/base-repository.js';
import { FindAllUnitsDto } from '../dtos/find-all-units.dto.js';
import { ResponseUnitDto } from '../dtos/response-unit-dto.js';
import { UNIT_POPULATE } from '../repository/unit-populate.js';
import { UnitRepository } from '../repository/unit-repository.js';
import { Unit } from '../schemas/unit-schema.js';

@Injectable()
export class FindAllUnitsUseCase {
  constructor(private readonly unitRepository: UnitRepository) {}
  async execute(
    query: FindAllUnitsDto,
  ): Promise<PaginatedResult<ResponseUnitDto>> {
    const matchQuery: QueryFilter<Unit> = { isDeleted: false, isActive: true };
    if (query.title) {
      // escape special characters so the title is matched as plain text
      const title = query.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      matchQuery.title = { $regex: title, $options: 'i' };
    }
    if (query.country) {
      matchQuery.country = query.country;
    }
    if (query.city) {
      matchQuery.city = query.city;
    }
    if (query.unitCategory) {
      matchQuery.unitCategory = query.unitCategory;
    }
    const result = await this.unitRepository.findPaginated(matchQuery, {
      page: query.page,
      limit: query.limit,
      ignoreLimit: query.ignoreLimit,
      sort: { createdAt: -1, _id: -1 },
      populate: UNIT_POPULATE,
    });
    const units = plainToInstance(ResponseUnitDto, result.data);
    return new PaginatedResult(
      units,
      result.totalCount,
      result.page,
      result.limit,
    );
  }
}
