import { Injectable } from '@nestjs/common';
import { JwtPayload } from '../auth/interfaces/jwt-payload.interface.js';
import { CreateUnitUseCase } from './use-cases/create-unit-usecase.js';
import { CreateUnitDto } from './dtos/create-unit-dto.js';

@Injectable()
export class UnitsService {
  constructor(private readonly createUnitUseCase: CreateUnitUseCase) {}
  async create(body: CreateUnitDto, currentUser: JwtPayload) {
    return this.createUnitUseCase.execute(body, currentUser);
  }
}
