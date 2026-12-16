import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { BaseRepository } from '../../common/data-access/base-repository.js';
import { RefreshToken } from '../schemas/refresh-token-schema.js';
import { ModelNames } from '../../common/data-access/model-names.enum.js';
import { Model } from 'mongoose';

@Injectable()
export class RefreshTokenRepository extends BaseRepository<RefreshToken> {
  constructor(
    @InjectModel(ModelNames.REFRESHTOKENS)
    private refreshTokenModel: Model<RefreshToken>,
  ) {
    super(refreshTokenModel);
  }
}
