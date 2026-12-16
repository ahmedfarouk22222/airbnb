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
import { CreateCountryDto } from './dtos/create-country-dto.js';
import { CountriesService } from './countries.service.js';
import { FindCountryByIdDto } from './dtos/find-country-by-id-dto.js';
import { ResponseCountryDto } from './dtos/response-country-dto.js';
import { UpdateCountryDto } from './dtos/update-country-dto.js';
import { FindAllDto } from './dtos/find-all.dto.js';

@Controller('countries')
export class CountriesController {
  constructor(private readonly countriesService: CountriesService) {}
  @Post()
  async createCountry(@Body() body: CreateCountryDto) {
    return this.countriesService.create(body);
  }
  @Get()
  async findAllCountries(@Query() qyery: FindAllDto) {
    return this.countriesService.findAll(qyery);
  }
  @Get('/:id')
  async findCountryById(
    @Param() param: FindCountryByIdDto,
  ): Promise<ResponseCountryDto> {
    return this.countriesService.findById(param.id);
  }

  @Patch('/:id')
  async updateCountry(
    @Param() param: FindCountryByIdDto,
    @Body() body: UpdateCountryDto,
  ): Promise<ResponseCountryDto> {
    return this.countriesService.update(param.id, body);
  }

  @Delete('/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteCountry(@Param() param: FindCountryByIdDto): Promise<void> {
    return this.countriesService.deleteById(param.id);
  }
}
