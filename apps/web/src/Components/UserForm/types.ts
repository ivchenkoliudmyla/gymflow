import type { User, UserFormData } from '../../types';

export interface UserFormProps {
  defaultValues?: Partial<User>;
  onSubmit: (data: UserFormData) => void;
  onRemove?: () => void;
}
