import { Injectable } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { NotFoundException } from '../../common/error-handling/custom-exceptions/not-found-exception.js';
import { ResponseUnitDto } from '../dtos/response-unit-dto.js';
import { UNIT_POPULATE } from '../repository/unit-populate.js';
import { UnitRepository } from '../repository/unit-repository.js';

@Injectable()
export class FindUnitByIdUseCase {
  constructor(private readonly unitRepository: UnitRepository) {}
  async execute(id: string): Promise<ResponseUnitDto> {
    const unit = await this.unitRepository.findById(id, {
      lean: true,
      populate: UNIT_POPULATE,
    });
    if (!unit || unit.isDeleted) {
      throw new NotFoundException('Unit not found');
    }
    return plainToInstance(ResponseUnitDto, unit);
  }
}
