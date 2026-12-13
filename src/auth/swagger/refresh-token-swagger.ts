import { applyDecorators } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiOperation,
} from '@nestjs/swagger';
export function RefreshTokenSwagger() {
  return applyDecorators(
    ApiOperation({ summary: 'Exchange a refresh token for new tokens' }),
    ApiCreatedResponse({
      description: 'Returns new access and refresh tokens',
    }),
    ApiBadRequestResponse({ description: 'Invalid or expired refresh token' }),
  );
}
