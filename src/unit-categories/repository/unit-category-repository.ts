import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BaseRepository } from '../../common/data-access/base-repository.js';
import { ModelNames } from '../../common/data-access/model-names.enum.js';
import { UnitCategory } from '../schemas/unit-category-schema.js';

@Injectable()
export class UnitCategoryRepository extends BaseRepository<UnitCategory> {
  constructor(
    @InjectModel(ModelNames.UNIT_CATEGORIES)
    private unitCategoryModel: Model<UnitCategory>,
  ) {
    super(unitCategoryModel);
  }
}
