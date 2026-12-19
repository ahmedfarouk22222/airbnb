import { Injectable } from '@nestjs/common';
import { UpsertAppSetingUseCase } from './use-cases/upsert-app-setings.usecase.js';
import { AppSetingsUpsertDto } from './dtos/upsert-app-setings.dtos.js';
import { ResponseAppSetingsDto } from './dtos/response-app-setings.dto.js';

@Injectable()
export class AppSetingsService {
  constructor(
    private readonly upsertAppSetingUseCase: UpsertAppSetingUseCase,
  ) {}
  async upsert(body: AppSetingsUpsertDto): Promise<ResponseAppSetingsDto> {
    return this.upsertAppSetingUseCase.execute(body);
  }
}
