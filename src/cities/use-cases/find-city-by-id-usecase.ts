import { Injectable } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { NotFoundException } from '../../common/error-handling/custom-exceptions/not-found-exception.js';
import { ResponseCityDto } from '../dtos/response-city-dto.js';
import { CityRepository } from '../repository/city-repository.js';
@Injectable()
export class FindCityByIdUseCase {
  constructor(private readonly cityRepository: CityRepository) {}
  async execute(id: string): Promise<ResponseCityDto> {
    const city = await this.cityRepository.findOne({
      _id: id,
      isDeleted: false,
    });
    if (!city) {
      throw new NotFoundException('City not found');
    }
    return plainToInstance(ResponseCityDto, city);
  }
}
