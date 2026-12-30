import { applyDecorators } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiNotFoundResponse,
  ApiOperation,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { ResponseUnitDto } from '../dtos/response-unit-dto.js';
export function CreateUnitSwagger() {
  return applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'Create a unit owned by the logged-in user' }),
    ApiCreatedResponse({
      description: 'Unit created successfully',
      type: ResponseUnitDto,
    }),
    ApiBadRequestResponse({
      description:
        'Validation failed, invalid availability dates, or city not in the selected country',
    }),
    ApiUnauthorizedResponse({
      description: 'Missing, invalid or expired token',
    }),
    ApiForbiddenResponse({ description: 'Only users can create units' }),
    ApiNotFoundResponse({
      description: 'Country, city or unit category not found',
    }),
  );
}
