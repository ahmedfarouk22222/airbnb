import { InjectModel } from '@nestjs/mongoose';
import { BaseRepository } from '../../common/data-access/base-repository.js';
import { ModelNames } from '../../common/data-access/model-names.enum.js';
import { Model } from 'mongoose';
import { SystemAdmin } from '../schemas/system-admins.schema.js';

export class SystemAdminRepository extends BaseRepository<SystemAdmin> {
  constructor(
    @InjectModel(ModelNames.SYSTEMADMINS)
    private systemAdminModel: Model<SystemAdmin>,
  ) {
    super(systemAdminModel);
  }
}
