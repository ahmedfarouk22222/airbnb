import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BaseRepository } from '../../common/data-access/base-repository.js';
import { ModelNames } from '../../common/data-access/model-names.enum.js';
import { Unit } from '../schemas/unit-schema.js';

@Injectable()
export class UnitRepository extends BaseRepository<Unit> {
  constructor(
    @InjectModel(ModelNames.UNITS)
    private unitModel: Model<Unit>,
  ) {
    super(unitModel);
  }
}
