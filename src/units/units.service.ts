import { Injectable } from '@nestjs/common';
import { JwtPayload } from '../auth/interfaces/jwt-payload.interface.js';
import { CreateUnitUseCase } from './use-cases/create-unit-usecase.js';
import { UpdateUnitUseCase } from './use-cases/update-unit-usecase.js';
import { FindAllUnitsUseCase } from './use-cases/find-all-units-usecase.js';
import { FindUnitByIdUseCase } from './use-cases/find-unit-by-id-usecase.js';
import { SoftDeleteUnitUseCase } from './use-cases/soft-delete-unit-usecase.js';
import { CreateUnitDto } from './dtos/create-unit-dto.js';
import { FindAllUnitsDto } from './dtos/find-all-units.dto.js';
import { UpdateUnitDto } from './dtos/update-unit-dto.js';

@Injectable()
export class UnitsService {
  constructor(
    private readonly createUnitUseCase: CreateUnitUseCase,
    private readonly updateUnitUseCase: UpdateUnitUseCase,
    private readonly findAllUnitsUseCase: FindAllUnitsUseCase,
    private readonly findUnitByIdUseCase: FindUnitByIdUseCase,
    private readonly softDeleteUnitUseCase: SoftDeleteUnitUseCase,
  ) {}
  async create(
    body: CreateUnitDto,
    currentUser: JwtPayload,
    photos?: Express.Multer.File[],
  ) {
    return this.createUnitUseCase.execute(body, currentUser, photos);
  }
  async findAll(query: FindAllUnitsDto) {
    return this.findAllUnitsUseCase.execute(query);
  }
  async findById(id: string) {
    return this.findUnitByIdUseCase.execute(id);
  }
  async update(id: string, body: UpdateUnitDto, currentUser: JwtPayload) {
    return this.updateUnitUseCase.execute(id, body, currentUser);
  }
  async deleteById(id: string, currentUser: JwtPayload) {
    return this.softDeleteUnitUseCase.execute(id, currentUser);
  }
}
