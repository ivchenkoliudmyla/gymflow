import { motion } from 'motion/react';
import { formatDate } from '@gymflow/shared';
import type { UserCardProps } from './types';
import { ROLE_BADGE } from './constants';

export function UserCard({ user, index, onClick }: UserCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ delay: index * 0.05 }}
      className="bg-surface rounded-xl shadow-sm border border-border p-4 cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="font-medium text-text-primary">{user.fullName}</p>
          <p className="text-sm text-text-muted mt-0.5">{formatDate(user.dateOfBirth)}</p>
        </div>
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${ROLE_BADGE[user.role]}`}>
          {user.role}
        </span>
      </div>
    </motion.div>
  );
}
