import { Injectable } from '@nestjs/common';
import { QueryFilter } from 'mongoose';
import { User } from './schemas/user.schema.js';
import { CreateUserDto } from './dtos/create-user-dto.js';
import { CreateUserUseCase } from './use-cases/create-user-usecase.js';
import { FindOneUserUseCase } from './use-cases/find-one-user-usecase.js';
@Injectable()
export class UsersService {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly findOneUserUseCase: FindOneUserUseCase,
  ) {}
  async create(body: CreateUserDto) {
    return this.createUserUseCase.execute(body);
  }
  async findOne(queryFilter: QueryFilter<User>) {
    return this.findOneUserUseCase.execute(queryFilter);
  }
}
