import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { AuthController } from './auth.controller.js';
import { UsersModule } from '../users/users.module.js';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import {
  RefreshToken,
  refreshTokenSchema,
} from './schemas/refresh-token-schema.js';
import { RegisterUseCase } from './use-cases/register.usecase.js';
import { GenerateTokenUseCase } from './use-cases/generate-tokens-use-case.js';
import { LoginUseCase } from './use-cases/login-use-case.js';
import { RefreshTokenUseCase } from './use-cases/refreshtoken.usecase.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: RefreshToken.name, schema: refreshTokenSchema },
    ]),
    UsersModule,
    JwtModule.registerAsync({
      useFactory: (configService: ConfigService) => ({
        secret: configService.getOrThrow('Jwt_secret'),
        signOptions: {
          expiresIn: configService.get('Access_token_expiration'),
        },
      }),
      inject: [ConfigService],
    }),
  ],
  providers: [
    AuthService,
    RegisterUseCase,
    GenerateTokenUseCase,
    LoginUseCase,
    RefreshTokenUseCase,
  ],
  controllers: [AuthController],
})
export class AuthModule {}
