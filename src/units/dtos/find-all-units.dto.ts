import { IsMongoId, IsOptional, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { PaginationDto } from '../../common/data-access/dtos/pagination.dto.js';

export class FindAllUnitsDto extends PaginationDto {
  @ApiPropertyOptional({
    description: 'Filter by part of the unit title',
    example: 'apartment',
  })
  @IsOptional()
  @IsString()
  title?: string;
  @ApiPropertyOptional({
    description: 'Filter by country id',
    example: '665f1c2e8b3e4a0012345678',
  })
  @IsOptional()
  @IsMongoId()
  country?: string;
  @ApiPropertyOptional({
    description: 'Filter by city id',
    example: '665f1c2e8b3e4a0012345679',
  })
  @IsOptional()
  @IsMongoId()
  city?: string;
  @ApiPropertyOptional({
    description: 'Filter by unit category id',
    example: '665f1c2e8b3e4a001234567a',
  })
  @IsOptional()
  @IsMongoId()
  unitCategory?: string;
}
