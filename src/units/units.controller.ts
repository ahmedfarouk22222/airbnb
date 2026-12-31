import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AllowedRoles } from '../auth/decorators/allowed-roles.decorator.js';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';
import type { JwtPayload } from '../auth/interfaces/jwt-payload.interface.js';
import { Roles } from '../common/constant/roles.constant.js';
import { CreateUnitDto } from './dtos/create-unit-dto.js';
import { FindAllUnitsDto } from './dtos/find-all-units.dto.js';
import { FindUnitByIdDto } from './dtos/find-unit-by-id-dto.js';
import { ResponseUnitDto } from './dtos/response-unit-dto.js';
import { UpdateUnitDto } from './dtos/update-unit-dto.js';
import { CreateUnitSwagger } from './swagger/create-unit-swagger.js';
import { FindAllUnitsSwagger } from './swagger/find-all-units-swagger.js';
import { FindUnitByIdSwagger } from './swagger/find-unit-by-id-swagger.js';
import { UpdateUnitSwagger } from './swagger/update-unit-swagger.js';
import { UnitsService } from './units.service.js';
import { Public } from '../auth/decorators/public.decorator.js';

@ApiTags('Units')
@Controller('units')
export class UnitsController {
  constructor(private readonly unitsService: UnitsService) {}
  @Post('create')
  @AllowedRoles(Roles.USER)
  @CreateUnitSwagger()
  async createUnit(
    @Body() body: CreateUnitDto,
    @CurrentUser() currentUser: JwtPayload,
  ): Promise<ResponseUnitDto> {
    return this.unitsService.create(body, currentUser);
  }
  @Public()
  @Get()
  @FindAllUnitsSwagger()
  async findAllUnits(@Query() query: FindAllUnitsDto) {
    return this.unitsService.findAll(query);
  }
  @Get('/:id')
  @FindUnitByIdSwagger()
  async findUnitById(
    @Param() param: FindUnitByIdDto,
  ): Promise<ResponseUnitDto> {
    return this.unitsService.findById(param.id);
  }
  @Patch('/:id')
  @AllowedRoles(Roles.USER)
  @UpdateUnitSwagger()
  async updateUnit(
    @Param() param: FindUnitByIdDto,
    @Body() body: UpdateUnitDto,
    @CurrentUser() currentUser: JwtPayload,
  ): Promise<ResponseUnitDto> {
    return this.unitsService.update(param.id, body, currentUser);
  }
}
