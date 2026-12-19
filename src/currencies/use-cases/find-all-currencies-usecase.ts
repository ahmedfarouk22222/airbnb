import { Injectable } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { QueryFilter } from 'mongoose';
import { Currency } from '../schemas/currency-schema.js';
import { ResponseCurrencyDto } from '../dtos/response-currency-dto.js';
import { FindAllCurrenciesDto } from '../dtos/find-all-currencies.dto.js';
import { CurrencyRepository } from '../repository/currency-repository.js';
import { PaginatedResult } from '../../common/data-access/base-repository.js';
@Injectable()
export class FindAllCurrenciesUseCase {
  constructor(private readonly currencyRepository: CurrencyRepository) {}
  async execute(
    query: FindAllCurrenciesDto,
  ): Promise<PaginatedResult<ResponseCurrencyDto>> {
    const matchQuery: QueryFilter<Currency> = { isDeleted: false };
    if (query?.name) {
      matchQuery.name = { $regex: query.name, $options: 'i' };
    }
    if (query?.code) {
      matchQuery.code = query.code.toUpperCase();
    }
    const result = await this.currencyRepository.findPaginated(matchQuery, {
      page: query?.page,
      limit: query?.limit,
      ignoreLimit: query?.ignoreLimit,
    });
    const currencies = plainToInstance(ResponseCurrencyDto, result.data);
    return new PaginatedResult(
      currencies,
      result.totalCount,
      result.page,
      result.limit,
    );
  }
}
