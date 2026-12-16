import { Injectable } from '@nestjs/common';
import { CreateCountryUseCase } from './use-cases/create-country-usecase.js';
import { FindCountryByIdUseCase } from './use-cases/find-country-by-id-usecase.js';
import { FindAllCountriesUseCase } from './use-cases/find-all-countries-usecase.js';
import { CreateCountryDto } from './dtos/create-country-dto.js';
import { SoftDeleteUseCase } from './use-cases/soft-delete-country-use-case.js';
import { UpdateCountryUseCase } from './use-cases/update-country-usecase.js';
import { UpdateCountryDto } from './dtos/update-country-dto.js';
import { FindAllDto } from './dtos/find-all.dto.js';

@Injectable()
export class CountriesService {
  constructor(
    private readonly createCountryUseCase: CreateCountryUseCase,
    private readonly findCountryByIdUseCase: FindCountryByIdUseCase,
    private readonly findAllCountriesUseCase: FindAllCountriesUseCase,
    private readonly softDeleteUseCase: SoftDeleteUseCase,
    private readonly updateCountryUseCase: UpdateCountryUseCase,
  ) {}
  async create(body: CreateCountryDto) {
    return this.createCountryUseCase.execute(body);
  }
  async findById(id: string) {
    return this.findCountryByIdUseCase.execute(id);
  }
  async findAll(query: FindAllDto) {
    return this.findAllCountriesUseCase.execute(query);
  }
  async update(id: string, body: UpdateCountryDto) {
    return this.updateCountryUseCase.execute(id, body);
  }
  async deleteById(id: string) {
    return this.softDeleteUseCase.execute(id);
  }
}
