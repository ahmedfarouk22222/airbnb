import { applyDecorators } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
export function GetMeSwagger() {
  return applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'Get the currently logged-in account' }),
    ApiOkResponse({ description: 'Returns the current account (no password)' }),
    ApiUnauthorizedResponse({
      description: 'Missing, invalid or expired token',
    }),
    ApiNotFoundResponse({ description: 'Account no longer exists' }),
  );
}
