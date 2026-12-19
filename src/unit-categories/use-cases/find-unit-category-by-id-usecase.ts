import { Injectable } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { NotFoundException } from '../../common/error-handling/custom-exceptions/not-found-exception.js';
import { ResponseUnitCategoryDto } from '../dtos/response-unit-category-dto.js';
import { UnitCategoryRepository } from '../repository/unit-category-repository.js';
@Injectable()
export class FindUnitCategoryByIdUseCase {
  constructor(
    private readonly unitCategoryRepository: UnitCategoryRepository,
  ) {}
  async execute(id: string): Promise<ResponseUnitCategoryDto> {
    const unitCategory = await this.unitCategoryRepository.findOne({
      _id: id,
      isDeleted: false,
    });
    if (!unitCategory) {
      throw new NotFoundException('Unit category not found');
    }
    return plainToInstance(ResponseUnitCategoryDto, unitCategory);
  }
}
