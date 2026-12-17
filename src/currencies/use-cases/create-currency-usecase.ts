import { Injectable } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { CreateCurrencyDto } from '../dtos/create-currency-dto.js';
import { ResponseCurrencyDto } from '../dtos/response-currency-dto.js';
import { BadRequestException } from '../../common/error-handling/custom-exceptions/bad-request-exception.js';
import { CurrencyRepository } from '../repository/currency-repository.js';
@Injectable()
export class CreateCurrencyUseCase {
  constructor(private readonly currencyRepository: CurrencyRepository) {}
  async execute(body: CreateCurrencyDto): Promise<ResponseCurrencyDto> {
    const existingCurrency = await this.currencyRepository.findOne({
      code: body.code.toUpperCase(),
      isDeleted: false,
    });
    if (existingCurrency) {
      throw new BadRequestException('Currency code already exists');
    }
    const createdCurrency = await this.currencyRepository.create(body);
    return plainToInstance(ResponseCurrencyDto, createdCurrency.toObject());
  }
}
