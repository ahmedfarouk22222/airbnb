import { Injectable } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { AppSetingsRepository } from '../repository/app-setings-repo.js';
import { AppSetingsUpsertDto } from '../dtos/upsert-app-setings.dtos.js';
import { ResponseAppSetingsDto } from '../dtos/response-app-setings.dto.js';
@Injectable()
export class UpsertAppSetingUseCase {
  constructor(private readonly appSetingsRepository: AppSetingsRepository) {}
  async execute(body: AppSetingsUpsertDto): Promise<ResponseAppSetingsDto> {
    const upsertAppSetings = await this.appSetingsRepository.findOneAndUpdate(
      { minminPrice: body.minPrice },
      { vatRate: body.vatRate },
      { upsert: true, returnDocument: 'after', lean: true },
    );
    return plainToInstance(ResponseAppSetingsDto, upsertAppSetings);
  }
}
