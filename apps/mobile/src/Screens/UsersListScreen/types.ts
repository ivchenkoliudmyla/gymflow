import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { User } from '@gymflow/shared';

export type Nav = NativeStackNavigationProp<RootStackParamList, 'UsersList'>;

export interface UserCardProps {
  item: User;
  index: number;
  onPress: () => void;
}