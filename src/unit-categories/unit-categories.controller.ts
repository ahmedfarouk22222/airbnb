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
import { UnitCategoriesService } from './unit-categories.service.js';
import { CreateUnitCategoryDto } from './dtos/create-unit-category-dto.js';
import { UpdateUnitCategoryDto } from './dtos/update-unit-category-dto.js';
import { FindUnitCategoryByIdDto } from './dtos/find-unit-category-by-id-dto.js';
import { FindAllUnitCategoriesDto } from './dtos/find-all-unit-categories.dto.js';
import { ResponseUnitCategoryDto } from './dtos/response-unit-category-dto.js';

@Controller('unit-categories')
export class UnitCategoriesController {
  constructor(private readonly unitCategoriesService: UnitCategoriesService) {}
  @Post()
  async createUnitCategory(
    @Body() body: CreateUnitCategoryDto,
  ): Promise<ResponseUnitCategoryDto> {
    return this.unitCategoriesService.create(body);
  }
  @Get()
  async findAllUnitCategories(@Query() query: FindAllUnitCategoriesDto) {
    return this.unitCategoriesService.findAll(query);
  }
  @Get('/:id')
  async findUnitCategoryById(
    @Param() param: FindUnitCategoryByIdDto,
  ): Promise<ResponseUnitCategoryDto> {
    return this.unitCategoriesService.findById(param.id);
  }
  @Patch('/:id')
  async updateUnitCategory(
    @Param() param: FindUnitCategoryByIdDto,
    @Body() body: UpdateUnitCategoryDto,
  ): Promise<ResponseUnitCategoryDto> {
    return this.unitCategoriesService.update(param.id, body);
  }
  @Delete('/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteUnitCategory(
    @Param() param: FindUnitCategoryByIdDto,
  ): Promise<void> {
    return this.unitCategoriesService.deleteById(param.id);
  }
}
