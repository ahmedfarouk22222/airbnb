import { NotFoundException } from '../../common/error-handling/custom-exceptions/not-found-exception.js';
import { ResponseCountryDto } from '../dtos/response-country-dto.js';
import { plainToInstance } from 'class-transformer';
import { Injectable } from '@nestjs/common';
import { CountryRepository } from '../repository/country-repository.js';
@Injectable()
export class FindCountryByIdUseCase {
  constructor(private readonly countryRepository: CountryRepository) {}
  async execute(id: string): Promise<ResponseCountryDto> {
    const country = await this.countryRepository.findOne({
      _id: id,
      isDeleted: false,
    });
    if (!country) {
      throw new NotFoundException('Country not found');
    }
    return plainToInstance(ResponseCountryDto, country);
  }
}
