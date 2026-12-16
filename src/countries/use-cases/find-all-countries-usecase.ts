import { Country } from '../schemas/countru-schema.js';
import { QueryFilter } from 'mongoose';
import { ResponseCountryDto } from '../dtos/response-country-dto.js';
import { plainToInstance } from 'class-transformer';
import { Injectable } from '@nestjs/common';
import { CountryRepository } from '../repository/country-repository.js';
import { FindAllDto } from '../dtos/find-all.dto.js';
import { PaginatedResult } from '../../common/data-access/base-repository.js';
@Injectable()
export class FindAllCountriesUseCase {
  constructor(private readonly countryRepository: CountryRepository) {}
  async execute(
    query: FindAllDto,
  ): Promise<PaginatedResult<ResponseCountryDto>> {
    const matchQuery: QueryFilter<Country> = { isDeleted: false };
    const result = await this.countryRepository.findPaginated(matchQuery, {
      page: query?.page,
      limit: query?.limit,
      ignoreLimit: query?.ignoreLimit,
    });
    const countries = plainToInstance(ResponseCountryDto, result.data);
    return new PaginatedResult(
      countries,
      result.totalCount,
      result.page,
      result.limit,
    );
  }
}
