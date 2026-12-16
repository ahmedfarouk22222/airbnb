import { InjectModel } from '@nestjs/mongoose';
import { BaseRepository } from '../../common/data-access/base-repository.js';
import { Country } from '../schemas/countru-schema.js';
import { ModelNames } from '../../common/data-access/model-names.enum.js';
import { Model } from 'mongoose';

export class CountryRepository extends BaseRepository<Country> {
  constructor(
    @InjectModel(ModelNames.COUNTRIES)
    private contryModel: Model<Country>,
  ) {
    super(contryModel);
  }
}
