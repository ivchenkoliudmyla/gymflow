import { Route, useNavigation, useRoute } from '@react-navigation/native';
import { useUsers } from '../../Store/UsersContext';
import { UserForm } from '../../Components/UserForm/UserForm';
import type { UserFormData } from '../../types';
import { Nav, NavRoute } from './types';

export function UserFormScreen() {
  const route = useRoute<NavRoute>();
  const navigation = useNavigation<Nav>();
  const { getUserById, addUser, updateUser, removeUser } = useUsers();

  const userId = route.params?.userId;
  const user = userId ? getUserById(userId) : undefined;

  function handleSubmit(data: UserFormData) {
    if (userId) {
      updateUser(userId, data);
    } else {
      addUser(data);
    }
    navigation.goBack();
  }

  function handleRemove() {
    if (userId) {
      removeUser(userId);
      navigation.goBack();
    }
  }

  return (
    <UserForm
      defaultValues={user}
      onSubmit={handleSubmit}
      onRemove={userId ? handleRemove : undefined}
    />
  );
}
