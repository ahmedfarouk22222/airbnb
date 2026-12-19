import { IsMongoId, IsNotEmpty } from 'class-validator';

export class FindUnitCategoryByIdDto {
  @IsNotEmpty()
  @IsMongoId()
  id: string;
}
