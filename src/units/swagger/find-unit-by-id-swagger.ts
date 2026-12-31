import { applyDecorators } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
export function FindUnitByIdSwagger() {
  return applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'Get a unit by id' }),
    ApiOkResponse({
      description:
        'Returns the unit; country, city, unitCategory and user include their name',
    }),
    ApiBadRequestResponse({ description: 'Invalid unit id' }),
    ApiUnauthorizedResponse({
      description: 'Missing, invalid or expired token',
    }),
    ApiNotFoundResponse({ description: 'Unit not found' }),
  );
}
