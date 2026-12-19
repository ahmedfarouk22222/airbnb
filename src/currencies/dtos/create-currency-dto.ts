import { IsNotEmpty, IsOptional, IsString, Length } from 'class-validator';

export class CreateCurrencyDto {
  @IsString()
  @IsNotEmpty()
  name: string;
  @IsString()
  @Length(3, 3)
  code: string;
  @IsString()
  @IsOptional()
  symbol: string;
}
