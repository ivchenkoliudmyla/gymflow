export type UserRole = 'STAFF' | 'MEMBER';

export interface User {
  id: string;
  fullName: string;
  role: UserRole;
  dateOfBirth?: string;
  createdAt: string;
}
