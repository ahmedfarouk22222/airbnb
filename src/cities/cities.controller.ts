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
import { CitiesService } from './cities.service.js';
import { CreateCityDto } from './dtos/create-city-dto.js';
import { UpdateCityDto } from './dtos/update-city-dto.js';
import { FindCityByIdDto } from './dtos/find-city-by-id-dto.js';
import { FindAllCitiesDto } from './dtos/find-all-cities.dto.js';
import { ResponseCityDto } from './dtos/response-city-dto.js';

@Controller('cities')
export class CitiesController {
  constructor(private readonly citiesService: CitiesService) {}
  @Post()
  async createCity(@Body() body: CreateCityDto): Promise<ResponseCityDto> {
    return this.citiesService.create(body);
  }
  @Get()
  async findAllCities(@Query() query: FindAllCitiesDto) {
    return this.citiesService.findAll(query);
  }
  @Get('/:id')
  async findCityById(
    @Param() param: FindCityByIdDto,
  ): Promise<ResponseCityDto> {
    return this.citiesService.findById(param.id);
  }
  @Patch('/:id')
  async updateCity(
    @Param() param: FindCityByIdDto,
    @Body() body: UpdateCityDto,
  ): Promise<ResponseCityDto> {
    return this.citiesService.update(param.id, body);
  }
  @Delete('/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteCity(@Param() param: FindCityByIdDto): Promise<void> {
    return this.citiesService.deleteById(param.id);
  }
}
