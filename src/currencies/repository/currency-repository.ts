import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BaseRepository } from '../../common/data-access/base-repository.js';
import { ModelNames } from '../../common/data-access/model-names.enum.js';
import { Currency } from '../schemas/currency-schema.js';

@Injectable()
export class CurrencyRepository extends BaseRepository<Currency> {
  constructor(
    @InjectModel(ModelNames.CURRENCIES)
    private currencyModel: Model<Currency>,
  ) {
    super(currencyModel);
  }
}
