import { Injectable } from '@nestjs/common';
import { NotFoundException } from '../../common/error-handling/custom-exceptions/not-found-exception.js';
import { UnitCategoryRepository } from '../repository/unit-category-repository.js';
@Injectable()
export class SoftDeleteUnitCategoryUseCase {
  constructor(
    private readonly unitCategoryRepository: UnitCategoryRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const deletedUnitCategory =
      await this.unitCategoryRepository.findOneAndUpdate(
        { _id: id, isDeleted: false },
        { isDeleted: true, deletedAt: new Date() },
      );
    if (!deletedUnitCategory) {
      throw new NotFoundException('Unit category not found');
    }
  }
}
