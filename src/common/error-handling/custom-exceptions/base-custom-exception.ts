import { ErrorResponseInterface } from '../error-response-interface.js';

export abstract class BaseCustomException extends Error {
  abstract statusCode: number;
  constructor(message: string) {
    super(message);
  }
  formatErrorResponse(): ErrorResponseInterface[] {
    return [{ message: this.message }];
  }
}
