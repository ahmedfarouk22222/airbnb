import { ArgumentsHost, Catch, ExceptionFilter } from '@nestjs/common';
import { Response } from 'express';
import { BaseCustomException } from './custom-exceptions/base-custom-exception.js';

@Catch()
export class CustomExceptionFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();
    if (exception instanceof BaseCustomException) {
      return response
        .status(exception.statusCode)
        .send({ errors: exception.formatErrorResponse() });
    }
    return response
      .status(500)
      .json({ errors: [{ message: 'Internal server error' }] });
  }
}
