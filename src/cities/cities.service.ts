import { Injectable } from '@nestjs/common';
import { CreateCityUseCase } from './use-cases/create-city-usecase.js';
import { FindCityByIdUseCase } from './use-cases/find-city-by-id-usecase.js';
import { FindAllCitiesUseCase } from './use-cases/find-all-cities-usecase.js';
import { UpdateCityUseCase } from './use-cases/update-city-usecase.js';
import { SoftDeleteCityUseCase } from './use-cases/soft-delete-city-usecase.js';
import { CreateCityDto } from './dtos/create-city-dto.js';
import { UpdateCityDto } from './dtos/update-city-dto.js';
import { FindAllCitiesDto } from './dtos/find-all-cities.dto.js';

@Injectable()
export class CitiesService {
  constructor(
    private readonly createCityUseCase: CreateCityUseCase,
    private readonly findCityByIdUseCase: FindCityByIdUseCase,
    private readonly findAllCitiesUseCase: FindAllCitiesUseCase,
    private readonly updateCityUseCase: UpdateCityUseCase,
    private readonly softDeleteCityUseCase: SoftDeleteCityUseCase,
  ) {}
  async create(body: CreateCityDto) {
    return this.createCityUseCase.execute(body);
  }
  async findById(id: string) {
    return this.findCityByIdUseCase.execute(id);
  }
  async findAll(query: FindAllCitiesDto) {
    return this.findAllCitiesUseCase.execute(query);
  }
  async update(id: string, body: UpdateCityDto) {
    return this.updateCityUseCase.execute(id, body);
  }
  async deleteById(id: string) {
    return this.softDeleteCityUseCase.execute(id);
  }
}
