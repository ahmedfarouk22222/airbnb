import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  Logger,
} from '@nestjs/common';
import { Response } from 'express';
import { BaseCustomException } from '../custom-exceptions/base-custom-exception.js';
import { I18nService, I18nValidationException } from 'nestjs-i18n';
import { formatInputValidationErrors } from '../input-validation/format-input-validation-errors.js';

@Catch()
export class CustomExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(CustomExceptionFilter.name);
  constructor(private readonly i18nService: I18nService) {}
  catch(exception: any, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();
    if (exception instanceof BaseCustomException) {
      return response
        .status(exception.statusCode)
        .send({ errors: exception.formatErrorResponse() });
    }
    if (exception instanceof I18nValidationException) {
      const inputFormatError = formatInputValidationErrors(
        exception.errors,
        this.i18nService,
        host,
      );
      return response.status(400).send({ errors: inputFormatError });
    }
    // Built-in Nest exceptions (route not found 404, etc.)
    if (exception instanceof HttpException) {
      return response
        .status(exception.getStatus())
        .json({ errors: [{ message: exception.message }] });
    }
    this.logger.error(exception);
    return response
      .status(500)
      .json({ errors: [{ message: 'Internal server error' }] });
  }
}
