import { ApiPropertyOptional, OmitType } from '@nestjs/swagger';
import { CreateUnitDto } from './create-unit-dto.js';

/** Describes the multipart form in Swagger, where photos are uploaded files. */
export class CreateUnitFormDto extends OmitType(CreateUnitDto, ['photos']) {
  @ApiPropertyOptional({
    type: 'array',
    items: { type: 'string', format: 'binary' },
  })
  photos?: unknown[];
}
