import { IsMongoId, IsOptional, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { PaginationDto } from '../../common/data-access/dtos/pagination.dto.js';

export class FindAllCitiesDto extends PaginationDto {
  @ApiPropertyOptional({
    description: 'Filter by country id',
    example: '6b215ef82cd6b34f76818c6e',
  })
  @IsOptional()
  @IsMongoId()
  country: string;
  @IsOptional()
  @IsString()
  name: string;
}
