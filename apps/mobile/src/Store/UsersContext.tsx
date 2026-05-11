import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { User, UserFormData } from '@gymflow/shared';
import { DateTime } from 'luxon';
import { initialData } from './initialData';
import { UsersContextValue } from './types';

const UsersContext = createContext<UsersContextValue | null>(null);

export function UsersProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>(initialData);

  const getUserById = useCallback(
    (id: string) => users.find((user) => user.id === id),
    [users],
  );

  const addUser = useCallback((data: UserFormData) => {
    const newUser: User = {
      id: Math.random().toString(36).slice(2),
      fullName: data.fullName,
      role: data.role,
      dateOfBirth: data.dateOfBirth || undefined,
      createdAt: DateTime.now().toISO()!,
    };
    setUsers((prev) => [newUser, ...prev]);
  }, []);

  const updateUser = useCallback((id: string, data: UserFormData) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id
          ? { ...u, fullName: data.fullName, role: data.role, dateOfBirth: data.dateOfBirth || undefined }
          : u,
      ),
    );
  }, []);

  const removeUser = useCallback((id: string) => {
    setUsers((prev) => prev.filter((user) => user.id !== id));
  }, []);

  return (
    <UsersContext.Provider value={{ users, getUserById, addUser, updateUser, removeUser }}>
      {children}
    </UsersContext.Provider>
  );
}

export function useUsers() {
  const ctx = useContext(UsersContext);
  if (!ctx) throw new Error('useUsers must be used within UsersProvider');
  return ctx;
}
