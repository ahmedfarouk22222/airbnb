import { Injectable } from '@nestjs/common';
import { QueryFilter } from 'mongoose';
import { User } from '../schemas/user.schema.js';
import { UserRepository } from '../repository/user-repository.js';
@Injectable()
export class FindOneUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}
  async execute(queryFilter: QueryFilter<User>) {
    return this.userRepository.findOne(queryFilter);
  }
}
