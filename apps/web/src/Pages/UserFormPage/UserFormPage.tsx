import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { UserForm } from '../../Components/UserForm/UserForm';
import { useUsers } from '../../Store/UsersContext';
import { ROUTES } from '../../Router/types';
import type { UserFormData } from '../../types';
import type { UserFormPageParams } from './types';

export function UserFormPage() {
  const { id } = useParams<UserFormPageParams>();
  const navigate = useNavigate();
  const { getUserById, addUser, updateUser, removeUser } = useUsers();

  const isEdit = Boolean(id);
  const user = id ? getUserById(id) : undefined;

  function handleSubmit(data: UserFormData) {
    if (isEdit && id) {
      updateUser(id, data);
    } else {
      addUser(data);
    }
    navigate(ROUTES.users);
  }

  function handleRemove() {
    if (id) {
      removeUser(id);
      navigate(ROUTES.users);
    }
  }

  if (isEdit && !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <p className="text-2xl font-bold text-text-primary">User not found</p>
          <button
            onClick={() => navigate(ROUTES.users)}
            className="mt-4 text-primary hover:underline"
          >
            Back to Users
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 sm:p-8 bg-background">
      <div className="max-w-lg mx-auto">

        <motion.button
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(ROUTES.users)}
          className="flex items-center gap-1 text-sm text-text-secondary hover:text-text-primary transition mb-6"
        >
          ← Back to Users
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="bg-surface rounded-2xl shadow-sm border border-border p-6 sm:p-8"
        >
          <h1 className="text-xl font-bold text-text-primary mb-6">
            {isEdit ? 'Edit User' : 'Create User'}
          </h1>

          <UserForm
            defaultValues={user}
            onSubmit={handleSubmit}
            onRemove={isEdit ? handleRemove : undefined}
          />
        </motion.div>

      </div>
    </div>
  );
}
