import { Module } from '@nestjs/common';

import { CustomExceptionFilter } from './common/error-handling/filters/custom-exception.filter.js';
import { CoreModule } from './core.module.js';
import { UsersModule } from './users/users.module.js';
import { AuthModule } from './auth/auth.module.js';

@Module({
  imports: [CoreModule, UsersModule, AuthModule],
  providers: [{ provide: 'App_Filter', useClass: CustomExceptionFilter }],
})
export class AppModule {}
