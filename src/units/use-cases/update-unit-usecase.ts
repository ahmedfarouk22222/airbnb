import { Injectable } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { JwtPayload } from '../../auth/interfaces/jwt-payload.interface.js';
import { ForbiddenException } from '../../common/error-handling/custom-exceptions/forbidden.exception.js';
import { NotFoundException } from '../../common/error-handling/custom-exceptions/not-found-exception.js';
import { ResponseUnitDto } from '../dtos/response-unit-dto.js';
import { UpdateUnitDto } from '../dtos/update-unit-dto.js';
import { UnitRepository } from '../repository/unit-repository.js';
import { UnitValidationUseCase } from './unit-validation-usecase.js';

@Injectable()
export class UpdateUnitUseCase {
  constructor(
    private readonly unitRepository: UnitRepository,
    private readonly unitValidationUseCase: UnitValidationUseCase,
  ) {}
  async execute(
    id: string,
    body: UpdateUnitDto,
    currentUser: JwtPayload,
  ): Promise<ResponseUnitDto> {
    const unit = await this.unitRepository.findOne({
      _id: id,
      isDeleted: false,
    });
    if (!unit) {
      throw new NotFoundException('Unit not found');
    }
    if (unit.user.toString() !== currentUser.id) {
      throw new ForbiddenException('You can only update your own units');
    }
    const { countryId, cityId, unitCategoryId, ...unitData } = body;
    if (countryId || cityId || unitCategoryId || unitData.availability) {
      // fill in the stored values so a new city is checked against its country
      await this.unitValidationUseCase.execute({
        countryId: countryId ?? unit.country.toString(),
        cityId: cityId ?? unit.city.toString(),
        unitCategoryId: unitCategoryId ?? unit.unitCategory.toString(),
        availability: unitData.availability,
      });
    }
    // fields that were not sent (or sent as null) keep their stored value
    const changes = Object.fromEntries(
      Object.entries({
        ...unitData,
        country: countryId,
        city: cityId,
        unitCategory: unitCategoryId,
      }).filter(([, value]) => value != null),
    );
    const updatedUnit = await this.unitRepository.findOneAndUpdate(
      { _id: id, user: currentUser.id, isDeleted: false },
      changes,
      { lean: true, runValidators: true },
    );
    if (!updatedUnit) {
      throw new NotFoundException('Unit not found');
    }
    return plainToInstance(ResponseUnitDto, updatedUnit);
  }
}
