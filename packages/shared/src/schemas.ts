import { z } from 'zod';

export const UserSchema = z.object({
  fullName: z
    .string()
    .min(3, 'Full name must be at least 3 characters')
    .max(50, 'Full name must be at most 50 characters'),
  role: z.enum(['STAFF', 'MEMBER'], {
    errorMap: () => ({ message: 'Role is required' }),
  }),
  dateOfBirth: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be in YYYY-MM-DD format')
    .optional()
    .or(z.literal('')),
});

export type UserFormData = z.infer<typeof UserSchema>;
