import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { AuthController } from './auth.controller.js';
import { UsersModule } from '../users/users.module.js';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { refreshTokenSchema } from './schemas/refresh-token-schema.js';
import { RegisterUseCase } from './use-cases/register.usecase.js';
import { GenerateTokenUseCase } from './use-cases/generate-tokens-use-case.js';
import { LoginUseCase } from './use-cases/login-use-case.js';
import { RefreshTokenUseCase } from './use-cases/refreshtoken.usecase.js';
import { ModelNames } from '../common/data-access/model-names.enum.js';
import { RefreshTokenRepository } from './repository/refresh-token-repository.js';
import { LoginAsUserUseCase } from './use-cases/login-as-user.usecase.js';
import { SystemAdminsModule } from '../system-admins/system-admins.module.js';
import { LoginAsSystemAdminUseCase } from './use-cases/login-as-system-admin.usecase.js';
import { GetMeUseCase } from './use-cases/get-me.usecase.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ModelNames.REFRESHTOKENS, schema: refreshTokenSchema },
    ]),
    UsersModule,
    SystemAdminsModule,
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
    RefreshTokenRepository,
    LoginAsUserUseCase,
    LoginAsSystemAdminUseCase,
    GetMeUseCase,
  ],
  controllers: [AuthController],
  exports: [JwtModule],
})
export class AuthModule {}
