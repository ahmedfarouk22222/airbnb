import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BaseRepository } from '../../common/data-access/base-repository.js';
import { ModelNames } from '../../common/data-access/model-names.enum.js';
import { City } from '../schemas/city-schema.js';

@Injectable()
export class CityRepository extends BaseRepository<City> {
  constructor(
    @InjectModel(ModelNames.CITIES)
    private cityModel: Model<City>,
  ) {
    super(cityModel);
  }
}
