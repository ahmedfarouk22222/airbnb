import { Injectable } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { UpdateCurrencyDto } from '../dtos/update-currency-dto.js';
import { ResponseCurrencyDto } from '../dtos/response-currency-dto.js';
import { BadRequestException } from '../../common/error-handling/custom-exceptions/bad-request-exception.js';
import { NotFoundException } from '../../common/error-handling/custom-exceptions/not-found-exception.js';
import { CurrencyRepository } from '../repository/currency-repository.js';
@Injectable()
export class UpdateCurrencyUseCase {
  constructor(private readonly currencyRepository: CurrencyRepository) {}
  async execute(
    id: string,
    body: UpdateCurrencyDto,
  ): Promise<ResponseCurrencyDto> {
    if (body.code) {
      const existingCurrency = await this.currencyRepository.findOne({
        _id: { $ne: id },
        code: body.code.toUpperCase(),
        isDeleted: false,
      });
      if (existingCurrency) {
        throw new BadRequestException('Currency code already exists');
      }
    }
    const updatedCurrency = await this.currencyRepository.findOneAndUpdate(
      { _id: id, isDeleted: false },
      body,
      { lean: true, runValidators: true },
    );
    if (!updatedCurrency) {
      throw new NotFoundException('Currency not found');
    }
    return plainToInstance(ResponseCurrencyDto, updatedCurrency);
  }
}
