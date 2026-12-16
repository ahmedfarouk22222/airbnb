import { Injectable } from '@nestjs/common';
import { NotFoundException } from '../../common/error-handling/custom-exceptions/not-found-exception.js';
import { CityRepository } from '../repository/city-repository.js';
@Injectable()
export class SoftDeleteCityUseCase {
  constructor(private readonly cityRepository: CityRepository) {}

  async execute(id: string): Promise<void> {
    const deletedCity = await this.cityRepository.findOneAndUpdate(
      { _id: id, isDeleted: false },
      { isDeleted: true, deletedAt: new Date() },
    );
    if (!deletedCity) {
      throw new NotFoundException('City not found');
    }
  }
}
