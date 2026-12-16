import { IsMongoId, IsNotEmpty, IsOptional, IsString } from 'class-validator';
export class UpdateCityDto {
  @IsString()
  @IsNotEmpty()
  @IsOptional()
  name: string;
  @IsMongoId()
  @IsOptional()
  countryId: string;
}
