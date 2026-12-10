import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { envSchemaValidation } from './common/configuration/env-schema-validation.js';
import configMapping from './common/configuration/config-mapping.js';
import {
  AcceptLanguageResolver,
  HeaderResolver,
  I18nModule,
  QueryResolver,
} from 'nestjs-i18n';
import path from 'path';
import { EnvironmentInterface } from './common/configuration/env.interface.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: envSchemaValidation,
      load: [configMapping],
    }),
    I18nModule.forRootAsync({
      useFactory: (configService: ConfigService<EnvironmentInterface>) => ({
        fallbackLanguage: configService.get('FullBack_lang') || 'en',
        loaderOptions: {
          path: path.join(import.meta.dirname, 'i18n'),
          watch: true,
          uri: configService.getOrThrow('DATABASE_URL'),
        },
      }),

      resolvers: [
        { use: QueryResolver, options: ['lang'] },
        AcceptLanguageResolver,
        new HeaderResolver(['x-lang']),
      ],
      inject: [ConfigService],
      imports: undefined,
    }),
  ],
})
export class CoreModule {}
