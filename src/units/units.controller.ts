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
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { ApiTags } from '@nestjs/swagger';
import bytes from 'bytes';
import { AllowedRoles } from '../auth/decorators/allowed-roles.decorator.js';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';
import type { JwtPayload } from '../auth/interfaces/jwt-payload.interface.js';
import { Roles } from '../common/constant/roles.constant.js';
import { MaxFileCount } from '../common/files/constants/file-count.constants.js';
import { createParseFilePipe } from '../common/files/files-validation-factory.js';
import { CreateUnitDto } from './dtos/create-unit-dto.js';
import { FindAllUnitsDto } from './dtos/find-all-units.dto.js';
import { FindUnitByIdDto } from './dtos/find-unit-by-id-dto.js';
import { ResponseUnitDto } from './dtos/response-unit-dto.js';
import { UpdateUnitDto } from './dtos/update-unit-dto.js';
import { CreateUnitSwagger } from './swagger/create-unit-swagger.js';
import { DeleteUnitSwagger } from './swagger/delete-unit-swagger.js';
import { FindAllUnitsSwagger } from './swagger/find-all-units-swagger.js';
import { FindUnitByIdSwagger } from './swagger/find-unit-by-id-swagger.js';
import { UpdateUnitSwagger } from './swagger/update-unit-swagger.js';
import { UnitsService } from './units.service.js';
import { Public } from '../auth/decorators/public.decorator.js';
import { FilesUploadsService } from '../files-uploads/files-uploads.service.js';
import { MulterFile } from '../files-uploads/types/multer-file.type.js';

const MAX_PHOTO_SIZE = '5MB';

@ApiTags('Units')
@Controller('units')
export class UnitsController {
  constructor(
    private readonly unitsService: UnitsService,
    private readonly filesUploadsService: FilesUploadsService,
  ) {}
  @Post('create')
  @AllowedRoles(Roles.USER)
  @UseInterceptors(
    FilesInterceptor('photos', MaxFileCount.UNIT_PHOTOS, {
      // stop reading oversized files instead of loading them into memory
      limits: { fileSize: bytes(MAX_PHOTO_SIZE) ?? undefined },
    }),
  )
  @CreateUnitSwagger()
  async createUnit(
    @Body() body: CreateUnitDto,
    @UploadedFiles(createParseFilePipe(MAX_PHOTO_SIZE, ['png', 'jpg'], false))
    photos: MulterFile[],
    @CurrentUser() currentUser: JwtPayload,
  ) {
    const uploadPhotos =
      await this.filesUploadsService.uploadMultipleFiles(photos);
    body.photos = uploadPhotos;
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
  @Delete('/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @AllowedRoles(Roles.USER)
  @DeleteUnitSwagger()
  async deleteUnit(
    @Param() param: FindUnitByIdDto,
    @CurrentUser() currentUser: JwtPayload,
  ): Promise<void> {
    return this.unitsService.deleteById(param.id, currentUser);
  }
}
