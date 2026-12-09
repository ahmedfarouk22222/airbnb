import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ConfigService } from '@nestjs/config';
import { EnvironmentInterface } from './common/configuration/env.interface.js';
import { CustomExceptionFilter } from './common/error-handling/filters/custom-exception.filter.js';
import { I18nValidationExceptionFilter, I18nValidationPipe } from 'nestjs-i18n';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {});
  const configService = app.get(ConfigService<EnvironmentInterface>);
  const port = configService.get('PORT') || 3000;
  app.useGlobalPipes(
    new I18nValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  // To translate the class-validator errors
  app.useGlobalFilters(
    new I18nValidationExceptionFilter({ detailedErrors: false }),
  );
  await app.listen(port);
}
await bootstrap();
