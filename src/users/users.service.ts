import { Injectable } from '@nestjs/common';
import { User } from './schemas/user.schema.js';
import { InjectModel } from '@nestjs/mongoose';
import { Model, QueryFilter } from 'mongoose';
import { CreateUserDto } from './dtos/create-user-dto.js';
import { BadRequestException } from '../common/error-handling/custom-exceptions/bad-request-exception.js';
import * as becrypt from 'bcryptjs';
@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModal: Model<User>) {}
  async create(body: CreateUserDto) {
    const existingUserByEmail = await this.userModal.findOne({
      email: body.email,
    });
    if (existingUserByEmail) {
      throw new BadRequestException('User with this email already exists');
    }
    const existingUserByPhoneNumber = await this.userModal.findOne({
      phoneNumber: body.phoneNumber,
    });
    if (existingUserByPhoneNumber) {
      throw new BadRequestException(
        'User with this phone number already exists',
      );
    }
    const hashedPassword = await becrypt.hash(body.password, 10);
    return await this.userModal.create({
      ...body,
      password: hashedPassword,
    });
  }
  async findOne(queryfilter: QueryFilter<User>) {
    return await this.userModal.findOne(queryfilter);
  }
}
