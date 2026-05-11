import type { User } from '@gymflow/shared';
import { DateTime } from 'luxon';

export const initialData: User[] = [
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
];
