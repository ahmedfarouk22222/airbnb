import { applyDecorators } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiNotFoundResponse,
  ApiOperation,
  ApiPayloadTooLargeResponse,
  ApiUnauthorizedResponse,
  ApiUnprocessableEntityResponse,
} from '@nestjs/swagger';
import { CreateUnitFormDto } from '../dtos/create-unit-form.dto.js';
import { ResponseUnitDto } from '../dtos/response-unit-dto.js';
export function CreateUnitSwagger() {
  return applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'Create a unit owned by the logged-in user' }),
    ApiConsumes('multipart/form-data'),
    ApiBody({ type: CreateUnitFormDto }),
    ApiCreatedResponse({
      description: 'Unit created successfully',
      type: ResponseUnitDto,
    }),
    ApiBadRequestResponse({
      description:
        'Validation failed, too many photos, invalid availability dates, or city not in the selected country',
    }),
    ApiUnauthorizedResponse({
      description: 'Missing, invalid or expired token',
    }),
    ApiForbiddenResponse({ description: 'Only users can create units' }),
    ApiNotFoundResponse({
      description: 'Country, city or unit category not found',
    }),
    ApiPayloadTooLargeResponse({ description: 'A photo is larger than 5MB' }),
    ApiUnprocessableEntityResponse({
      description: 'A photo is not a real PNG or JPG image',
    }),
  );
}
