import { IsMongoId, IsNotEmpty } from 'class-validator';

export class FindCountryByIdDto {
  @IsNotEmpty()
  @IsMongoId()
  id: string;
}
