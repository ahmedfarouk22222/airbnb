import { Injectable } from '@nestjs/common';
import { RegisterDto } from '../dtos/register.dto.js';
import { CreateUserDto } from '../../users/dtos/create-user-dto.js';
import { UsersService } from '../../users/users.service.js';
import { GenerateTokenUseCase } from './generate-tokens-use-case.js';
import { Roles } from '../../common/constant/roles.constant.js';

@Injectable()
export class RegisterUseCase {
  constructor(
    private readonly userService: UsersService,
    private readonly generateTokenUseCase: GenerateTokenUseCase,
  ) {}
  async execute(body: RegisterDto) {
    const createUserDto: CreateUserDto = { ...body };
    const createdUser = await this.userService.create(createUserDto);
    const accessToken = await this.generateTokenUseCase.execute({
      id: createdUser.id.toString(),
      role: Roles.USER,
    });
    return accessToken;
  }
}
