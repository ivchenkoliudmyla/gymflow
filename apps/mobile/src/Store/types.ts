import type { User, UserFormData } from '@gymflow/shared';

export interface UsersContextValue {
  users: User[];
  getUserById: (id: string) => User | undefined;
  addUser: (data: UserFormData) => void;
  updateUser: (id: string, data: UserFormData) => void;
  removeUser: (id: string) => void;
}