import { applyDecorators } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiForbiddenResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { ResponseUnitDto } from '../dtos/response-unit-dto.js';
export function UpdateUnitSwagger() {
  return applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'Update a unit owned by the logged-in user' }),
    ApiOkResponse({
      description: 'Unit updated successfully',
      type: ResponseUnitDto,
    }),
    ApiBadRequestResponse({
      description:
        'Validation failed, invalid availability dates, or city not in the selected country',
    }),
    ApiUnauthorizedResponse({
      description: 'Missing, invalid or expired token',
    }),
    ApiForbiddenResponse({
      description: 'Only the user who owns the unit can update it',
    }),
    ApiNotFoundResponse({
      description: 'Unit, country, city or unit category not found',
    }),
  );
}
