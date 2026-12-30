import { SetMetadata } from '@nestjs/common';
import { Roles } from '../../common/constant/roles.constant.js';

export const ROLES_KEY = 'roles';

/**
 * Restricts a route (or a whole controller) to the given roles.
 * Routes without it are open to any logged-in account.
 * @example @AllowedRoles(Roles.SYSTEM_ADMIN)
 */
export const AllowedRoles = (...roles: Roles[]) =>
  SetMetadata(ROLES_KEY, roles);
