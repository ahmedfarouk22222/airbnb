import { Injectable } from '@nestjs/common';
import { NotFoundException } from '../../common/error-handling/custom-exceptions/not-found-exception.js';
import { CurrencyRepository } from '../repository/currency-repository.js';
@Injectable()
export class SoftDeleteCurrencyUseCase {
  constructor(private readonly currencyRepository: CurrencyRepository) {}

  async execute(id: string): Promise<void> {
    const deletedCurrency = await this.currencyRepository.findOneAndUpdate(
      { _id: id, isDeleted: false },
      { isDeleted: true, deletedAt: new Date() },
    );
    if (!deletedCurrency) {
      throw new NotFoundException('Currency not found');
    }
  }
}
