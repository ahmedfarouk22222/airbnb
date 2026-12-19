import { Body, Controller, Put } from '@nestjs/common';
import { AppSetingsService } from './app-setings.service.js';
import { AppSetingsUpsertDto } from './dtos/upsert-app-setings.dtos.js';

@Controller('app-setings')
export class AppSetingsController {
  constructor(private readonly appSetingsService: AppSetingsService) {}
  @Put()
  async upsert(@Body() body: AppSetingsUpsertDto) {
    return this.appSetingsService.upsert(body);
  }
}
