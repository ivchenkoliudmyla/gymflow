import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { UsersListScreen } from '../Screens/UsersListScreen/UsersListScreen';
import { UserFormScreen } from '../Screens/UserFormScreen/UserFormScreen';
import { RootStackParamList } from './types';
import { COLOR_SKY_500, COLOR_WHITE } from '../Resources/colors';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: COLOR_SKY_500 },
        headerTintColor: COLOR_WHITE,
        headerTitleStyle: { fontWeight: '600' },
      }}
    >
      <Stack.Screen
        name="UsersList"
        component={UsersListScreen}
        options={{ title: 'Users' }}
      />
      <Stack.Screen
        name="UserForm"
        component={UserFormScreen}
        options={({ route }) => ({
          title: route.params?.userId ? 'Edit User' : 'New User',
        })}
      />
    </Stack.Navigator>
  );
}
