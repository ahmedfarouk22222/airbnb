import { Injectable } from '@nestjs/common';
import { JwtPayload } from '../../auth/interfaces/jwt-payload.interface.js';
import { ForbiddenException } from '../../common/error-handling/custom-exceptions/forbidden.exception.js';
import { NotFoundException } from '../../common/error-handling/custom-exceptions/not-found-exception.js';
import { UnitRepository } from '../repository/unit-repository.js';

@Injectable()
export class SoftDeleteUnitUseCase {
  constructor(private readonly unitRepository: UnitRepository) {}
  async execute(id: string, currentUser: JwtPayload): Promise<void> {
    const unit = await this.unitRepository.findOne({
      _id: id,
      isDeleted: false,
    });
    if (!unit) {
      throw new NotFoundException('Unit not found');
    }
    if (unit.user.toString() !== currentUser.id) {
      throw new ForbiddenException('You can only delete your own units');
    }
    const deletedUnit = await this.unitRepository.findOneAndUpdate(
      { _id: id, user: currentUser.id, isDeleted: false },
      { isDeleted: true, deletedAt: new Date() },
    );
    if (!deletedUnit) {
      throw new NotFoundException('Unit not found');
    }
  }
}
