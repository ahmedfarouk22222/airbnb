import { Injectable } from '@nestjs/common';
import { Types } from 'mongoose';
import { plainToInstance } from 'class-transformer';
import { CreateCityDto } from '../dtos/create-city-dto.js';
import { ResponseCityDto } from '../dtos/response-city-dto.js';
import { BadRequestException } from '../../common/error-handling/custom-exceptions/bad-request-exception.js';
import { CityRepository } from '../repository/city-repository.js';
import { CountriesService } from '../../countries/countries.service.js';
@Injectable()
export class CreateCityUseCase {
  constructor(
    private readonly cityRepository: CityRepository,
    private readonly countriesService: CountriesService,
  ) {}
  async execute(body: CreateCityDto): Promise<ResponseCityDto> {
    const existingCountry = await this.countriesService.findById(
      body.countryId,
    );
    if (!existingCountry) {
      throw new BadRequestException('City already exists in this country');
    }
    const existingCityName = await this.cityRepository.findOne({
      name: body.name,
      country: body.countryId,
      isDeleted: false,
    });
    if (existingCityName) {
      throw new BadRequestException('City already exists in this country');
    }
    const createdCity = await this.cityRepository.create({
      name: body.name,
      country: new Types.ObjectId(body.countryId),
    });
    return plainToInstance(ResponseCityDto, createdCity.toObject());
  }
}
