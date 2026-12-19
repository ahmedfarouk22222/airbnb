import { IsMongoId, IsNotEmpty } from 'class-validator';

export class FindCurrencyByIdDto {
  @IsNotEmpty()
  @IsMongoId()
  id: string;
}
