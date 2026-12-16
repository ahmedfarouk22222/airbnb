import { Module } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { UserSchema } from './schemas/user.schema.js';
import { ModelNames } from '../common/data-access/model-names.enum.js';
import { MongooseModule } from '@nestjs/mongoose';
import { UserRepository } from './repository/user-repository.js';
import { CreateUserUseCase } from './use-cases/create-user-usecase.js';
import { FindOneUserUseCase } from './use-cases/find-one-user-usecase.js';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: ModelNames.USERS, schema: UserSchema }]),
  ],
  providers: [
    UsersService,
    UserRepository,
    CreateUserUseCase,
    FindOneUserUseCase,
  ],
  exports: [UsersService],
})
export class UsersModule {}
