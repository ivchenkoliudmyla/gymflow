import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { User, UserFormData } from '@gymflow/shared';
import { DateTime } from 'luxon';

const SEED_USERS: User[] = [
  {
    id: '1',
    fullName: 'Alice Johnson',
    role: 'MEMBER',
    dateOfBirth: '1992-04-15',
    createdAt: DateTime.now().minus({ days: 10 }).toISO()!,
  },
  {
    id: '2',
    fullName: 'Bob Smith',
    role: 'STAFF',
    dateOfBirth: '1985-11-30',
    createdAt: DateTime.now().minus({ days: 5 }).toISO()!,
  },
  {
    id: '3',
    fullName: 'Carol White',
    role: 'MEMBER',
    createdAt: DateTime.now().minus({ days: 2 }).toISO()!,
  },
];

interface UsersContextValue {
  users: User[];
  getUserById: (id: string) => User | undefined;
  addUser: (data: UserFormData) => User;
  updateUser: (id: string, data: UserFormData) => void;
  removeUser: (id: string) => void;
}

const UsersContext = createContext<UsersContextValue | null>(null);

export function UsersProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>(SEED_USERS);

  const getUserById = useCallback(
    (id: string) => users.find((u) => u.id === id),
    [users],
  );

  const addUser = useCallback((data: UserFormData): User => {
    const newUser: User = {
      id: crypto.randomUUID(),
      fullName: data.fullName,
      role: data.role,
      dateOfBirth: data.dateOfBirth || undefined,
      createdAt: DateTime.now().toISO()!,
    };
    setUsers((prev) => [newUser, ...prev]);
    return newUser;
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
    setUsers((prev) => prev.filter((u) => u.id !== id));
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
