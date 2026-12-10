import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import { RegisterDto } from './dtos/register.dto.js';
import { CreateUserDto } from '../users/dtos/create-user-dto.js';

@Injectable()
export class AuthService {
  constructor(private readonly usersService: UsersService) {}
  async register(body: RegisterDto) {
    const createUserDto: CreateUserDto = { ...body };
    await this.usersService.create(createUserDto);
  }
}
