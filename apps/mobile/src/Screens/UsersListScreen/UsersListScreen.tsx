import { useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useUsers } from '../../Store/UsersContext';
import { styles } from './styles';
import type { User } from '../../types';
import { Nav } from './types';
import { UserCard } from './UserCard';

export function UsersListScreen() {
  const { users } = useUsers();
  const navigation = useNavigation<Nav>();
  const [search, setSearch] = useState('');

  const filtered = users.filter((user) =>
    user.fullName.toLowerCase().includes(search.toLowerCase()),
  );

  const renderItem = useCallback(
    ({ item, index }: { item: User; index: number }) => (
      <UserCard
        item={item}
        index={index}
        onPress={() => navigation.navigate('UserForm', { userId: item.id })}
      />
    ),
    [navigation],
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View>
            <TextInput
              style={styles.searchInput}
              placeholder="Search by name..."
              placeholderTextColor={styles.searchPlaceholder.color}
              value={search}
              onChangeText={setSearch}
            />
            <Text style={styles.subtitle}>{users.length} users total</Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No users yet</Text>
          </View>
        }
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('UserForm', {})}
        activeOpacity={0.85}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}
