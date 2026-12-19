import { IsOptional, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { PaginationDto } from '../../common/data-access/dtos/pagination.dto.js';

export class FindAllUnitCategoriesDto extends PaginationDto {
  @ApiPropertyOptional({
    description: 'Filter by unit category name',
    example: 'Apartment',
  })
  @IsOptional()
  @IsString()
  name: string;
}
