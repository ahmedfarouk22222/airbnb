import { Module } from '@nestjs/common';

import { CustomExceptionFilter } from './common/error-handling/filters/custom-exception.filter.js';
import { CoreModule } from './core.module.js';

@Module({
  imports: [CoreModule],
  providers: [{ provide: 'App_Filter', useClass: CustomExceptionFilter }],
})
export class AppModule {}
