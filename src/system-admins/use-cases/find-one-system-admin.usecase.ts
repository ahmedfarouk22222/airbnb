import { Injectable } from '@nestjs/common';
import { QueryFilter } from 'mongoose';
import { SystemAdmin } from '../schemas/system-admins.schema.js';
import { SystemAdminRepository } from '../repository/system-admin.repository.js';

@Injectable()
export class FindOneSystemAdminUseCase {
  constructor(private readonly systemAdminRepository: SystemAdminRepository) {}
  async execute(queryFilter: QueryFilter<SystemAdmin>) {
    return this.systemAdminRepository.findOne(queryFilter);
  }
}
