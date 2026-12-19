import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BaseRepository } from '../../common/data-access/base-repository.js';
import { ModelNames } from '../../common/data-access/model-names.enum.js';
import { AppSetings } from '../schemas/app-setings-schema.js';

@Injectable()
export class AppSetingsRepository extends BaseRepository<AppSetings> {
  constructor(
    @InjectModel(ModelNames.APPSETINGS)
    private appSetings: Model<AppSetings>,
  ) {
    super(appSetings);
  }
}
