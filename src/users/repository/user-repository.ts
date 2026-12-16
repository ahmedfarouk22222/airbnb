import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { BaseRepository } from '../../common/data-access/base-repository.js';
import { User } from '../schemas/user.schema.js';
import { ModelNames } from '../../common/data-access/model-names.enum.js';
import { Model } from 'mongoose';

@Injectable()
export class UserRepository extends BaseRepository<User> {
  constructor(
    @InjectModel(ModelNames.USERS)
    private userModel: Model<User>,
  ) {
    super(userModel);
  }
}
