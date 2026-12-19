import { Injectable } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { NotFoundException } from '../../common/error-handling/custom-exceptions/not-found-exception.js';
import { ResponseCurrencyDto } from '../dtos/response-currency-dto.js';
import { CurrencyRepository } from '../repository/currency-repository.js';
@Injectable()
export class FindCurrencyByIdUseCase {
  constructor(private readonly currencyRepository: CurrencyRepository) {}
  async execute(id: string): Promise<ResponseCurrencyDto> {
    const currency = await this.currencyRepository.findOne({
      _id: id,
      isDeleted: false,
    });
    if (!currency) {
      throw new NotFoundException('Currency not found');
    }
    return plainToInstance(ResponseCurrencyDto, currency);
  }
}
