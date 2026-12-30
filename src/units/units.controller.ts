import { Body, Controller, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AllowedRoles } from '../auth/decorators/allowed-roles.decorator.js';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';
import type { JwtPayload } from '../auth/interfaces/jwt-payload.interface.js';
import { Roles } from '../common/constant/roles.constant.js';
import { CreateUnitDto } from './dtos/create-unit-dto.js';
import { ResponseUnitDto } from './dtos/response-unit-dto.js';
import { CreateUnitSwagger } from './swagger/create-unit-swagger.js';
import { UnitsService } from './units.service.js';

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
}
