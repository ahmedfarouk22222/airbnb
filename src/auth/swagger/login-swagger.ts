import { applyDecorators } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiOperation,
} from '@nestjs/swagger';
export function LoginSwagger() {
  return applyDecorators(
    ApiOperation({ summary: 'Log in with email and password' }),
    ApiCreatedResponse({ description: 'Returns access and refresh tokens' }),
    ApiBadRequestResponse({ description: 'Invalid credentials' }),
  );
}
