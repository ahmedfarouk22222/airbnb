import { Injectable } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { Types } from 'mongoose';
import { JwtPayload } from '../../auth/interfaces/jwt-payload.interface.js';
import { FileStorageService } from '../../common/files/file-storage.service.js';
import { CreateUnitDto } from '../dtos/create-unit-dto.js';
import { ResponseUnitDto } from '../dtos/response-unit-dto.js';
import { UnitRepository } from '../repository/unit-repository.js';
import { UnitValidationUseCase } from './unit-validation-usecase.js';

@Injectable()
export class CreateUnitUseCase {
  constructor(
    private readonly unitRepository: UnitRepository,
    private readonly unitValidationUseCase: UnitValidationUseCase,
    private readonly fileStorageService: FileStorageService,
  ) {}
  async execute(
    body: CreateUnitDto,
    currentUser: JwtPayload,
    photos: Express.Multer.File[] = [],
  ): Promise<ResponseUnitDto> {
    await this.unitValidationUseCase.execute(body);
    const { countryId, cityId, unitCategoryId, ...unitData } = body;
    const uploadedPhotos = await this.fileStorageService.saveMany(
      photos,
      'units',
    );
    try {
      const createdUnit = await this.unitRepository.create({
        ...unitData,
        photos: [...(unitData.photos ?? []), ...uploadedPhotos],
        country: new Types.ObjectId(countryId),
        city: new Types.ObjectId(cityId),
        unitCategory: new Types.ObjectId(unitCategoryId),
        user: new Types.ObjectId(currentUser.id),
      });
      return plainToInstance(ResponseUnitDto, createdUnit.toObject());
    } catch (error) {
      // don't leave files behind for a unit that was not created
      await this.fileStorageService.removeMany(uploadedPhotos);
      throw error;
    }
  }
}
