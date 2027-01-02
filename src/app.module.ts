import { Module } from '@nestjs/common';
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { CustomExceptionFilter } from './common/error-handling/filters/custom-exception.filter.js';
import { CoreModule } from './core.module.js';
import { UsersModule } from './users/users.module.js';
import { AuthModule } from './auth/auth.module.js';
import { CountriesModule } from './countries/countries.module.js';
import { CitiesModule } from './cities/cities.module.js';
import { CurrenciesModule } from './currencies/currencies.module.js';
import { UnitCategoriesModule } from './unit-categories/unit-categories.module.js';
import { AppSetingsModule } from './app-setings/app-setings.module.js';
import { SystemAdminsModule } from './system-admins/system-admins.module.js';
import { JwtAuthGuard } from './auth/guards/jwt-auth.guard.js';
import { RolesGuard } from './auth/guards/roles.guard.js';
import { TransformResponseInterceptor } from './common/interceptors/transform-response/transform-response.interceptor.js';
import { UnitsModule } from './units/units.module.js';
import { FilesUploadsModule } from './files-uploads/files-uploads.module.js';

@Module({
  imports: [
    CoreModule,
    UsersModule,
    AuthModule,
    CountriesModule,
    CitiesModule,
    CurrenciesModule,
    UnitCategoriesModule,
    AppSetingsModule,
    SystemAdminsModule,
    UnitsModule,
    FilesUploadsModule,
  ],
  providers: [
    { provide: APP_FILTER, useClass: CustomExceptionFilter },
    // Order matters: authenticate first, then check roles
    { provide: APP_GUARD, useClass: JwtAuthGuard },
    { provide: APP_GUARD, useClass: RolesGuard },
    { provide: APP_INTERCEPTOR, useClass: TransformResponseInterceptor },
  ],
})
export class AppModule {}
