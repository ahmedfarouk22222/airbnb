import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ConfigService } from '@nestjs/config';
import { EnvironmentInterface } from './common/configuration/env.interface.js';
import { I18nValidationPipe } from 'nestjs-i18n';
import { SwaggerConfig } from './common/swagger/swagger-config.js';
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

  SwaggerConfig.setup(app);
  await app.listen(port);
}
await bootstrap();
