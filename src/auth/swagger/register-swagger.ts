import { applyDecorators } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiOperation,
} from '@nestjs/swagger';
export function RegisterSwagger() {
  return applyDecorators(
    ApiOperation({ summary: 'Register a new user' }),
    ApiCreatedResponse({ description: 'User registered successfully' }),
    ApiBadRequestResponse({
      description: 'Validation failed or email already in use',
    }),
  );
}
