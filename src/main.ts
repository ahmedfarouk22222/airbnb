import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ConfigService } from '@nestjs/config';
import { EnvironmentInterface } from './common/configuration/env.interface.js';
import { CustomExceptionFilter } from './common/error-handling/custom-exception.filter.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {});
  const configService = app.get(ConfigService<EnvironmentInterface>);
  const port = configService.get('PORT') || 3000;
  app.useGlobalFilters(new CustomExceptionFilter());
  await app.listen(port);
}
await bootstrap();
