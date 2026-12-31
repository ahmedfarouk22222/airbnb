import { applyDecorators } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
export function FindAllUnitsSwagger() {
  return applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'List active units, newest first' }),
    ApiOkResponse({
      description:
        'Returns a page of units; country, city, unitCategory and user include their name',
    }),
    ApiBadRequestResponse({ description: 'Invalid filter' }),
    ApiUnauthorizedResponse({
      description: 'Missing, invalid or expired token',
    }),
  );
}
