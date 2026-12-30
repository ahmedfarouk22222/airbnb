import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { JwtPayload } from '../interfaces/jwt-payload.interface.js';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator.js';
import { UnauthorizedException } from '../../common/error-handling/custom-exceptions/unauthorized.exception.js';

// Shape of the access token signed by GenerateTokenUseCase: signAsync({ payload })
interface AccessTokenClaims {
  payload: JwtPayload;
  type?: string;
  iat: number;
  exp: number;
}

export interface AuthenticatedRequest extends Request {
  user: JwtPayload;
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    // 0. Skip routes/controllers marked with @Public()
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) return true;

    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();

    // 1. Extract token
    const token = this.extractTokenFromHeader(request);
    if (!token) {
      throw new UnauthorizedException('Access token is missing');
    }

    // 2. Verify token (signature + expiry)
    let claims: AccessTokenClaims;
    try {
      claims = await this.jwtService.verifyAsync<AccessTokenClaims>(token);
    } catch {
      throw new UnauthorizedException('Invalid or expired access token');
    }

    // 3. Validate token content: refresh tokens are signed with the same
    //    secret, so they must not be accepted as access tokens.
    if (
      claims.type === 'refresh' ||
      !claims.payload?.id ||
      !claims.payload?.role
    ) {
      throw new UnauthorizedException('Invalid access token');
    }

    // 4. Build user object and attach it to the request
    request.user = {
      id: claims.payload.id,
      role: claims.payload.role,
    };

    return true;
  }

  private extractTokenFromHeader(request: Request): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' && token ? token : undefined;
  }
}
