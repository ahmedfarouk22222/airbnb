import { IsMongoId, IsNotEmpty } from 'class-validator';

export class FindCityByIdDto {
  @IsNotEmpty()
  @IsMongoId()
  id: string;
}
