import type { User } from '../../types';

export const ROLE_BADGE: Record<User['role'], string> = {
  STAFF:  'bg-role-staff-bg text-role-staff-text',
  MEMBER: 'bg-role-member-bg text-role-member-text',
};
