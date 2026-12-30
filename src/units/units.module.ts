import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ModelNames } from '../common/data-access/model-names.enum.js';
import { UnitSchema } from './schemas/unit-schema.js';
import { UnitsService } from './units.service.js';
import { UnitsController } from './units.controller.js';
import { UnitRepository } from './repository/unit-repository.js';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: ModelNames.UNITS, schema: UnitSchema }]),
  ],
  providers: [UnitsService, UnitRepository],
  controllers: [UnitsController],
})
export class UnitsModule {}
