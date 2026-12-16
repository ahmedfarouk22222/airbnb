import { IsMongoId, IsNotEmpty, IsString } from 'class-validator';

export class CreateCityDto {
  @IsString()
  @IsNotEmpty()
  name: string;
  @IsMongoId()
  @IsNotEmpty()
  countryId: string;
}
