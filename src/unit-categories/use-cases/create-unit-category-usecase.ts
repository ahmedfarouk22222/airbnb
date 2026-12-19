import { Injectable } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { CreateUnitCategoryDto } from '../dtos/create-unit-category-dto.js';
import { ResponseUnitCategoryDto } from '../dtos/response-unit-category-dto.js';
import { BadRequestException } from '../../common/error-handling/custom-exceptions/bad-request-exception.js';
import { UnitCategoryRepository } from '../repository/unit-category-repository.js';
@Injectable()
export class CreateUnitCategoryUseCase {
  constructor(
    private readonly unitCategoryRepository: UnitCategoryRepository,
  ) {}
  async execute(body: CreateUnitCategoryDto): Promise<ResponseUnitCategoryDto> {
    const existingUnitCategory = await this.unitCategoryRepository.findOne({
      name: body.name,
      isDeleted: false,
    });
    if (existingUnitCategory) {
      throw new BadRequestException('Unit category already exists');
    }
    const createdUnitCategory = await this.unitCategoryRepository.create(body);
    return plainToInstance(
      ResponseUnitCategoryDto,
      createdUnitCategory.toObject(),
    );
  }
}
