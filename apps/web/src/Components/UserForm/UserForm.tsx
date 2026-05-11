import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { UserSchema, type UserFormData } from '@gymflow/shared';
import type { UserFormProps } from './types';

export function UserForm({ defaultValues, onSubmit, onRemove }: UserFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isDirty },
  } = useForm<UserFormData>({
    resolver: zodResolver(UserSchema),
    defaultValues: {
      fullName: defaultValues?.fullName ?? '',
      role: defaultValues?.role ?? undefined,
      dateOfBirth: defaultValues?.dateOfBirth ?? '',
    },
  });

  useEffect(() => {
    reset({
      fullName: defaultValues?.fullName ?? '',
      role: defaultValues?.role ?? undefined,
      dateOfBirth: defaultValues?.dateOfBirth ?? '',
    });
  }, [defaultValues?.id, reset]); // eslint-disable-line react-hooks/exhaustive-deps

  const isDisabled = !!defaultValues?.id && !isDirty;

  const inputBase =
    'w-full px-4 py-2.5 rounded-lg border bg-surface text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary transition';

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      {/* Full Name */}
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-1">
          Full Name <span className="text-error">*</span>
        </label>
        <input
          {...register('fullName')}
          type="text"
          placeholder="e.g. John Doe"
          className={`${inputBase} ${errors.fullName ? 'border-error-light' : 'border-border'}`}
        />
        {errors.fullName && (
          <p className="mt-1 text-sm text-error">{errors.fullName.message}</p>
        )}
      </div>

      {/* Role */}
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-1">
          Role <span className="text-error">*</span>
        </label>
        <Controller
          control={control}
          name="role"
          render={({ field: { value, onChange } }) => (
            <div className="flex gap-3">
              {(['STAFF', 'MEMBER'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => onChange(r)}
                  className={`flex-1 py-3 rounded-lg border font-semibold text-sm transition cursor-pointer ${
                    value === r
                      ? 'bg-primary border-primary text-white'
                      : 'border-border bg-surface text-text-secondary'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          )}
        />
        {errors.role && (
          <p className="mt-1 text-sm text-error">{errors.role.message}</p>
        )}
      </div>

      {/* Date of Birth */}
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-1">
          Date of Birth
        </label>
        <input
          {...register('dateOfBirth')}
          type="date"
          className={`${inputBase} ${errors.dateOfBirth ? 'border-error-light' : 'border-border'}`}
        />
        {errors.dateOfBirth && (
          <p className="mt-1 text-sm text-error">{errors.dateOfBirth.message}</p>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={isDisabled}
          className="flex-1 py-2.5 px-6 bg-primary hover:bg-primary-dark text-white font-medium rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {defaultValues?.id ? 'Save Changes' : 'Create User'}
        </button>
        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="py-2.5 px-6 bg-error-bg hover:bg-error-border text-error font-medium rounded-lg border border-error-border transition"
          >
            Remove User
          </button>
        )}
      </div>
    </form>
  );
}
