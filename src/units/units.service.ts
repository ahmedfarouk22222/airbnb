import { Injectable } from '@nestjs/common';
import { JwtPayload } from '../auth/interfaces/jwt-payload.interface.js';
import { CreateUnitUseCase } from './use-cases/create-unit-usecase.js';
import { UpdateUnitUseCase } from './use-cases/update-unit-usecase.js';
import { CreateUnitDto } from './dtos/create-unit-dto.js';
import { UpdateUnitDto } from './dtos/update-unit-dto.js';

@Injectable()
export class UnitsService {
  constructor(
    private readonly createUnitUseCase: CreateUnitUseCase,
    private readonly updateUnitUseCase: UpdateUnitUseCase,
  ) {}
  async create(body: CreateUnitDto, currentUser: JwtPayload) {
    return this.createUnitUseCase.execute(body, currentUser);
  }
  async update(id: string, body: UpdateUnitDto, currentUser: JwtPayload) {
    return this.updateUnitUseCase.execute(id, body, currentUser);
  }
}
