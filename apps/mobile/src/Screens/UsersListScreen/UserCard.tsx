import { useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, Animated } from 'react-native';
import { formatDate } from '@gymflow/shared';
import { cardStyles as styles } from './styles';
import { UserCardProps } from './types';
import { COLOR_PURPLE_100, COLOR_PURPLE_700, COLOR_SKY_100, COLOR_SKY_700 } from '../../Resources/colors';

export function UserCard({ item, index, onPress }: UserCardProps) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(24)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 300,
        delay: index * 60,
        useNativeDriver: true,
      }),
      Animated.spring(translateY, {
        toValue: 0,
        delay: index * 60,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const roleColors = {
    STAFF:  { bg: COLOR_PURPLE_100, text: COLOR_PURPLE_700 },
    MEMBER: { bg: COLOR_SKY_100,    text: COLOR_SKY_700 },
  }[item.role];

  return (
    <Animated.View style={{ opacity, transform: [{ translateY }] }}>
      <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.75}>
        <View style={styles.content}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {item.fullName.charAt(0).toUpperCase()}
            </Text>
          </View>

          <View style={styles.info}>
            <Text style={styles.name}>{item.fullName}</Text>
            <Text style={styles.dob}>{formatDate(item.dateOfBirth)}</Text>
          </View>

          <View style={[styles.badge, { backgroundColor: roleColors.bg }]}>
            <Text style={[styles.badgeText, { color: roleColors.text }]}>
              {item.role}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}
