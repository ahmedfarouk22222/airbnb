import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module.js';
import { ConfigService } from '@nestjs/config';
import { EnvironmentInterface } from './common/configuration/env.interface.js';
import { I18nValidationPipe } from 'nestjs-i18n';
import {
  UPLOADS_DIR,
  UPLOADS_URL_PREFIX,
} from './common/files/constants/uploads.constants.js';
import { SwaggerConfig } from './common/swagger/swagger-config.js';
async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {});
  const configService = app.get(ConfigService<EnvironmentInterface>);
  const port = configService.get('PORT') || 3000;
  app.useGlobalPipes(
    new I18nValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  app.useStaticAssets(UPLOADS_DIR, { prefix: UPLOADS_URL_PREFIX });
  SwaggerConfig.setup(app);
  await app.listen(port);
}
await bootstrap();
