import { PartialType } from '@nestjs/swagger';
import { CreateUnitDto } from './create-unit-dto.js';

// skipNullProperties: false rejects null for fields that are required on create
export class UpdateUnitDto extends PartialType(CreateUnitDto, {
  skipNullProperties: false,
}) {}
