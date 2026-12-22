import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsNotEmpty } from 'class-validator';
import { Roles } from '../../common/constant/roles.constant.js';

export class LoginDto {
  @ApiProperty({ example: 'john@example.com' })
  @IsEmail()
  email: string;
  @ApiProperty({ example: 'P@ssw0rd123' })
  @IsNotEmpty()
  password: string;
  @ApiProperty({
    enum: Roles,
    description: 'role',
    example: Roles.USER,
  })
  @IsNotEmpty()
  @IsEnum(Roles)
  role: Roles;
}
