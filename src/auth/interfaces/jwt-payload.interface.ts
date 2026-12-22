import { Roles } from '../../common/constant/roles.constant.js';

export interface JwtPayload {
  id: string;
  role: Roles;
}
