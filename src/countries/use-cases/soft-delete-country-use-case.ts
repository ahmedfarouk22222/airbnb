import { Injectable } from '@nestjs/common';
import { NotFoundException } from '../../common/error-handling/custom-exceptions/not-found-exception.js';
import { CountryRepository } from '../repository/country-repository.js';
@Injectable()
export class SoftDeleteUseCase {
  constructor(private readonly countryRepository: CountryRepository) {}

  async execute(id: string): Promise<void> {
    const deletedCountry = await this.countryRepository.findOneAndUpdate(
      { _id: id, isDeleted: false },
      { isDeleted: true, deletedAt: new Date() },
    );
    if (!deletedCountry) {
      throw new NotFoundException('Country not found');
    }
  }
}
