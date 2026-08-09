import { SetMetadata } from '@nestjs/common';
import { Role } from '../enums/user-type.enum';

export const ROLES_KEY = 'roles';

console.log('ROLES_KEY:', ROLES_KEY); // Debugging statement to verify the value of ROLES_KEY
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
