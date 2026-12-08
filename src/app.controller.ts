import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';
import { NotFoundException } from './common/error-handling/custom-exceptions/not-found-exception.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    throw new NotFoundException('This is a custom not found exception');
    return this.appService.getHello();
  }
}
