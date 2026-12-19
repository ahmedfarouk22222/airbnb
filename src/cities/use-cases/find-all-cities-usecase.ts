import { Injectable } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { QueryFilter } from 'mongoose';
import { City } from '../schemas/city-schema.js';
import { ResponseCityDto } from '../dtos/response-city-dto.js';
import { FindAllCitiesDto } from '../dtos/find-all-cities.dto.js';
import { CityRepository } from '../repository/city-repository.js';
import { PaginatedResult } from '../../common/data-access/base-repository.js';
@Injectable()
export class FindAllCitiesUseCase {
  constructor(private readonly cityRepository: CityRepository) {}
  async execute(
    query: FindAllCitiesDto,
  ): Promise<PaginatedResult<ResponseCityDto>> {
    const matchQuery: QueryFilter<City> = { isDeleted: false };
    if (query?.country) {
      matchQuery.country = query.country;
    }
    if (query?.name) {
      matchQuery.name = { $regex: query.name, $options: 'i' };
    }

    const result = await this.cityRepository.findPaginated(matchQuery, {
      page: query?.page,
      limit: query?.limit,
      ignoreLimit: query?.ignoreLimit,
      populate: [{ path: 'country', select: 'name' }],
    });
    const cities = plainToInstance(ResponseCityDto, result.data);
    return new PaginatedResult(
      cities,
      result.totalCount,
      result.page,
      result.limit,
    );
  }
}
