import { Injectable } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { UpdateCityDto } from '../dtos/update-city-dto.js';
import { ResponseCityDto } from '../dtos/response-city-dto.js';
import { BadRequestException } from '../../common/error-handling/custom-exceptions/bad-request-exception.js';
import { NotFoundException } from '../../common/error-handling/custom-exceptions/not-found-exception.js';
import { CityRepository } from '../repository/city-repository.js';
import { CountriesService } from '../../countries/countries.service.js';
@Injectable()
export class UpdateCityUseCase {
  constructor(
    private readonly cityRepository: CityRepository,
    private readonly countriesService: CountriesService,
  ) {}
  async execute(id: string, body: UpdateCityDto): Promise<ResponseCityDto> {
    const city = await this.cityRepository.findOne({
      _id: id,
      isDeleted: false,
    });
    if (!city) {
      throw new NotFoundException('City not found');
    }
    if (body.countryId) {
      // throws NotFoundException if the new country doesn't exist or is deleted
      await this.countriesService.findById(body.countryId);
    }
    const name = body.name ?? city.name;
    const country = body.countryId ?? city.country.toString();
    if (body.name || body.countryId) {
      const existingCityName = await this.cityRepository.findOne({
        _id: { $ne: id },
        name,
        country,
        isDeleted: false,
      });
      if (existingCityName) {
        throw new BadRequestException('City already exists in this country');
      }
    }
    const updatedCity = await this.cityRepository.findOneAndUpdate(
      { _id: id, isDeleted: false },
      { name, country },
      { lean: true },
    );
    if (!updatedCity) {
      throw new NotFoundException('City not found');
    }
    return plainToInstance(ResponseCityDto, updatedCity);
  }
}
