import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CurrenciesService } from './currencies.service.js';
import { CreateCurrencyDto } from './dtos/create-currency-dto.js';
import { UpdateCurrencyDto } from './dtos/update-currency-dto.js';
import { FindCurrencyByIdDto } from './dtos/find-currency-by-id-dto.js';
import { FindAllCurrenciesDto } from './dtos/find-all-currencies.dto.js';
import { ResponseCurrencyDto } from './dtos/response-currency-dto.js';

@Controller('currencies')
export class CurrenciesController {
  constructor(private readonly currenciesService: CurrenciesService) {}
  @Post()
  async createCurrency(
    @Body() body: CreateCurrencyDto,
  ): Promise<ResponseCurrencyDto> {
    return this.currenciesService.create(body);
  }
  @Get()
  async findAllCurrencies(@Query() query: FindAllCurrenciesDto) {
    return this.currenciesService.findAll(query);
  }
  @Get('/:id')
  async findCurrencyById(
    @Param() param: FindCurrencyByIdDto,
  ): Promise<ResponseCurrencyDto> {
    return this.currenciesService.findById(param.id);
  }
  @Patch('/:id')
  async updateCurrency(
    @Param() param: FindCurrencyByIdDto,
    @Body() body: UpdateCurrencyDto,
  ): Promise<ResponseCurrencyDto> {
    return this.currenciesService.update(param.id, body);
  }
  @Delete('/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteCurrency(@Param() param: FindCurrencyByIdDto): Promise<void> {
    return this.currenciesService.deleteById(param.id);
  }
}
