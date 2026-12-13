import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty } from 'class-validator';

export class RegisterDto {
  @ApiProperty({ example: 'John Doe' })
  @IsNotEmpty()
  name: string;
  @ApiProperty({ example: 'john@example.com' })
  @IsEmail()
  email: string;
  @ApiProperty({ example: 'P@ssw0rd123' })
  @IsNotEmpty()
  password: string;
  @ApiProperty({ example: '+201234567890' })
  @IsNotEmpty()
  phoneNumber: string;
}
