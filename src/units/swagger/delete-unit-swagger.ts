import { applyDecorators } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiForbiddenResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOperation,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
export function DeleteUnitSwagger() {
  return applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'Delete a unit owned by the logged-in user' }),
    ApiNoContentResponse({ description: 'Unit deleted successfully' }),
    ApiBadRequestResponse({ description: 'Invalid unit id' }),
    ApiUnauthorizedResponse({
      description: 'Missing, invalid or expired token',
    }),
    ApiForbiddenResponse({
      description: 'Only the user who owns the unit can delete it',
    }),
    ApiNotFoundResponse({ description: 'Unit not found' }),
  );
}
