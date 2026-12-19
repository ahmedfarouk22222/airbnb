import { Injectable } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { UpdateUnitCategoryDto } from '../dtos/update-unit-category-dto.js';
import { ResponseUnitCategoryDto } from '../dtos/response-unit-category-dto.js';
import { BadRequestException } from '../../common/error-handling/custom-exceptions/bad-request-exception.js';
import { NotFoundException } from '../../common/error-handling/custom-exceptions/not-found-exception.js';
import { UnitCategoryRepository } from '../repository/unit-category-repository.js';
@Injectable()
export class UpdateUnitCategoryUseCase {
  constructor(
    private readonly unitCategoryRepository: UnitCategoryRepository,
  ) {}
  async execute(
    id: string,
    body: UpdateUnitCategoryDto,
  ): Promise<ResponseUnitCategoryDto> {
    if (body.name) {
      const existingUnitCategory = await this.unitCategoryRepository.findOne({
        _id: { $ne: id },
        name: body.name,
        isDeleted: false,
      });
      if (existingUnitCategory) {
        throw new BadRequestException('Unit category already exists');
      }
    }
    const updatedUnitCategory =
      await this.unitCategoryRepository.findOneAndUpdate(
        { _id: id, isDeleted: false },
        body,
        { lean: true },
      );
    if (!updatedUnitCategory) {
      throw new NotFoundException('Unit category not found');
    }
    return plainToInstance(ResponseUnitCategoryDto, updatedUnitCategory);
  }
}
