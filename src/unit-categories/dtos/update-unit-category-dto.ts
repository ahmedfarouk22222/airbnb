import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
export class UpdateUnitCategoryDto {
  @IsString()
  @IsNotEmpty()
  @IsOptional()
  name: string;
  @IsString()
  @IsOptional()
  icon: string;
}
