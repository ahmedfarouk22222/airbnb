import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { I18nService } from 'nestjs-i18n';
import { Roles } from '../../common/constant/roles.constant.js';
import { ForbiddenException } from '../../common/error-handling/custom-exceptions/forbidden.exception.js';
import { ROLES_KEY } from '../decorators/allowed-roles.decorator.js';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator.js';
import { AuthenticatedRequest } from './jwt-auth.guard.js';

/**
 * Runs after JwtAuthGuard, so request.user is already set.
 * Checks the user's role against the roles given in @AllowedRoles().
 */
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly I18n: I18nService,
  ) {}

  canActivate(context: ExecutionContext): boolean {
    const targets = [context.getHandler(), context.getClass()];

    const isPublic = this.reflector.getAllAndOverride<boolean>(
      IS_PUBLIC_KEY,
      targets,
    );
    if (isPublic) return true;

    const allowedRoles = this.reflector.getAllAndOverride<Roles[]>(
      ROLES_KEY,
      targets,
    );
    // No @AllowedRoles() → any authenticated account may access
    if (!allowedRoles || allowedRoles.length === 0) return true;

    const { user } = context.switchToHttp().getRequest<AuthenticatedRequest>();

    if (!user || !allowedRoles.includes(user.role)) {
      throw new ForbiddenException(this.I18n.translate('auth.Forbidden'));
    }
    return true;
  }
}
