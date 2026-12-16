import { CreateCountryDto } from '../dtos/create-country-dto.js';
import { BadRequestException } from '../../common/error-handling/custom-exceptions/bad-request-exception.js';
import { ResponseCountryDto } from '../dtos/response-country-dto.js';
import { plainToInstance } from 'class-transformer';
import { Injectable } from '@nestjs/common';
import { CountryRepository } from '../repository/country-repository.js';
@Injectable()
export class CreateCountryUseCase {
  constructor(private readonly countryRepository: CountryRepository) {}
  async execute(body: CreateCountryDto): Promise<ResponseCountryDto> {
    const existingCountryName = await this.countryRepository.findOne({
      name: body.name,
      isDeleted: false,
    });
    if (existingCountryName) {
      throw new BadRequestException('Name already Existing');
    }
    const createdCountry = await this.countryRepository.create(body);
    return plainToInstance(ResponseCountryDto, createdCountry.toObject());
  }
}
