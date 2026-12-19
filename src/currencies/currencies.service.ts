import { Injectable } from '@nestjs/common';
import { CreateCurrencyUseCase } from './use-cases/create-currency-usecase.js';
import { FindCurrencyByIdUseCase } from './use-cases/find-currency-by-id-usecase.js';
import { FindAllCurrenciesUseCase } from './use-cases/find-all-currencies-usecase.js';
import { UpdateCurrencyUseCase } from './use-cases/update-currency-usecase.js';
import { SoftDeleteCurrencyUseCase } from './use-cases/soft-delete-currency-usecase.js';
import { CreateCurrencyDto } from './dtos/create-currency-dto.js';
import { UpdateCurrencyDto } from './dtos/update-currency-dto.js';
import { FindAllCurrenciesDto } from './dtos/find-all-currencies.dto.js';

@Injectable()
export class CurrenciesService {
  constructor(
    private readonly createCurrencyUseCase: CreateCurrencyUseCase,
    private readonly findCurrencyByIdUseCase: FindCurrencyByIdUseCase,
    private readonly findAllCurrenciesUseCase: FindAllCurrenciesUseCase,
    private readonly updateCurrencyUseCase: UpdateCurrencyUseCase,
    private readonly softDeleteCurrencyUseCase: SoftDeleteCurrencyUseCase,
  ) {}
  async create(body: CreateCurrencyDto) {
    return this.createCurrencyUseCase.execute(body);
  }
  async findById(id: string) {
    return this.findCurrencyByIdUseCase.execute(id);
  }
  async findAll(query: FindAllCurrenciesDto) {
    return this.findAllCurrenciesUseCase.execute(query);
  }
  async update(id: string, body: UpdateCurrencyDto) {
    return this.updateCurrencyUseCase.execute(id, body);
  }
  async deleteById(id: string) {
    return this.softDeleteCurrencyUseCase.execute(id);
  }
}
