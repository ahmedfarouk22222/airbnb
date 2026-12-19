import { IsNotEmpty, IsOptional, IsString, Length } from 'class-validator';
export class UpdateCurrencyDto {
  @IsString()
  @IsNotEmpty()
  @IsOptional()
  name: string;
  @IsString()
  @Length(3, 3)
  @IsOptional()
  code: string;
}
