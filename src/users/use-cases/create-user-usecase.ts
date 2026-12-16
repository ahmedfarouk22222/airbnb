import { Injectable } from '@nestjs/common';
import * as becrypt from 'bcryptjs';
import { CreateUserDto } from '../dtos/create-user-dto.js';
import { BadRequestException } from '../../common/error-handling/custom-exceptions/bad-request-exception.js';
import { UserRepository } from '../repository/user-repository.js';
@Injectable()
export class CreateUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}
  async execute(body: CreateUserDto) {
    const existingUserByEmail = await this.userRepository.findOne({
      email: body.email,
    });
    if (existingUserByEmail) {
      throw new BadRequestException('User with this email already exists');
    }
    const existingUserByPhoneNumber = await this.userRepository.findOne({
      phoneNumber: body.phoneNumber,
    });
    if (existingUserByPhoneNumber) {
      throw new BadRequestException(
        'User with this phone number already exists',
      );
    }
    const hashedPassword = await becrypt.hash(body.password, 10);
    return this.userRepository.create({
      ...body,
      password: hashedPassword,
    });
  }
}
