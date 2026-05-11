import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  Platform,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import DateTimePicker from '@react-native-community/datetimepicker';
import { UserFormData, UserSchema } from '@gymflow/shared';
import { DateTime } from 'luxon';
import { styles } from './styles';
import { UserFormProps } from './types';
import { COLOR_SLATE_300 } from '../../Resources/colors';

export function UserForm({ defaultValues, onSubmit, onRemove }: UserFormProps) {
  const [showDatePicker, setShowDatePicker] = useState(false);

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isDirty },
  } = useForm<UserFormData>({
    resolver: zodResolver(UserSchema),
    defaultValues: {
      fullName: defaultValues?.fullName ?? '',
      role: defaultValues?.role ?? undefined,
      dateOfBirth: defaultValues?.dateOfBirth ?? '',
    },
  });

  const dateOfBirth = watch('dateOfBirth');
  const isDisabled = !!defaultValues?.id && !isDirty;

  function handleDateChange(_: unknown, selected?: Date) {
    setShowDatePicker(Platform.OS === 'ios');
    if (selected) {
      setValue('dateOfBirth', DateTime.fromJSDate(selected).toISODate() ?? '', {
        shouldValidate: true,
        shouldDirty: true,
      });
    }
  }

  function handleRemovePress() {
    Alert.alert(
      'Remove User',
      'Are you sure you want to remove this user?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Remove', style: 'destructive', onPress: onRemove },
      ],
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.label}>
        Full Name <Text style={styles.required}>*</Text>
      </Text>
      <Controller
        control={control}
        name="fullName"
        render={({ field: { onChange, value, onBlur } }) => (
          <TextInput
            style={[styles.input, errors.fullName && styles.inputError]}
            placeholder="e.g. John Doe"
            placeholderTextColor={COLOR_SLATE_300}
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
          />
        )}
      />
      {errors.fullName && (
        <Text style={styles.errorText}>{errors.fullName.message}</Text>
      )}

      <Text style={[styles.label, styles.labelTop]}>
        Role <Text style={styles.required}>*</Text>
      </Text>
      <Controller
        control={control}
        name="role"
        render={({ field: { value, onChange } }) => (
          <View style={styles.roleRow}>
            {(['STAFF', 'MEMBER'] as const).map((role) => (
              <TouchableOpacity
                key={role}
                style={[styles.roleBtn, value === role && styles.roleBtnActive]}
                onPress={() => onChange(role)}
                activeOpacity={0.7}
              >
                <Text style={[styles.roleBtnText, value === role && styles.roleBtnTextActive]}>
                  {role}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      />
      {errors.role && (
        <Text style={styles.errorText}>{errors.role.message}</Text>
      )}

      <Text style={[styles.label, styles.labelTop]}>Date of Birth</Text>
      <TouchableOpacity
        style={[styles.input, styles.dateButton]}
        onPress={() => setShowDatePicker(true)}
        activeOpacity={0.7}
      >
        <Text style={dateOfBirth ? styles.dateText : styles.datePlaceholder}>
          {dateOfBirth
            ? DateTime.fromISO(dateOfBirth).toFormat('dd MMM yyyy')
            : 'Select date...'}
        </Text>
      </TouchableOpacity>

      {showDatePicker && (
        <DateTimePicker
          value={dateOfBirth ? new Date(dateOfBirth) : new Date()}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleDateChange}
          maximumDate={new Date()}
        />
      )}

      <TouchableOpacity
        style={[styles.submitBtn, isDisabled && styles.submitBtnDisabled]}
        onPress={handleSubmit(onSubmit)}
        activeOpacity={0.8}
        disabled={isDisabled}
      >
        <Text style={styles.submitText}>
          {defaultValues?.id ? 'Save Changes' : 'Create User'}
        </Text>
      </TouchableOpacity>

      {onRemove && (
        <TouchableOpacity
          style={styles.removeBtn}
          onPress={handleRemovePress}
          activeOpacity={0.8}
        >
          <Text style={styles.removeText}>Remove User</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}
