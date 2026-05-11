import type { User } from '../../types';

export interface UserCardProps {
  user: User;
  index: number;
  onClick: () => void;
}
