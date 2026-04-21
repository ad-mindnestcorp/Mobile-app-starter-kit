import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { useMemo, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/context/theme-context';
import { Radius, Shadow } from '@/constants/theme';

interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'info' | 'success' | 'warning';
}

const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    title: 'Welcome!',
    message: 'Thanks for using our app. Explore the features and customize your experience.',
    time: 'Just now',
    read: false,
    type: 'success',
  },
  {
    id: '2',
    title: 'Getting Started',
    message: 'Check out the explore tab to discover new content.',
    time: '5 min ago',
    read: false,
    type: 'info',
  },
  {
    id: '3',
    title: 'Tip of the Day',
    message: 'You can customize the app theme in your profile settings.',
    time: '1 hour ago',
    read: true,
    type: 'info',
  },
];

export default function NotificationsScreen() {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const getIconForType = (type: Notification['type']) => {
    switch (type) {
      case 'success':
        return 'checkmark-circle';
      case 'warning':
        return 'warning';
      default:
        return 'information-circle';
    }
  };

  const getColorForType = (type: Notification['type']) => {
    switch (type) {
      case 'success':
        return colors.positive;
      case 'warning':
        return colors.warning;
      default:
        return colors.primary;
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Notifications</Text>
            <Text style={styles.subtitle}>
              {unreadCount > 0 ? `${unreadCount} unread` : 'All caught up!'}
            </Text>
          </View>
          {unreadCount > 0 && (
            <TouchableOpacity onPress={markAllRead} style={styles.markAllBtn}>
              <Text style={styles.markAllText}>Mark all read</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* TODO: Replace mock notifications with real data
            - Fetch from your backend API
            - Set up push notification handling
            - Add pull-to-refresh
            - Implement notification actions
        */}

        {notifications.length === 0 ? (
          <View style={styles.empty}>
            <Ionicons name="notifications-off-outline" size={48} color={colors.textMuted} />
            <Text style={styles.emptyTitle}>No notifications</Text>
            <Text style={styles.emptyText}>
              You&apos;re all caught up! New notifications will appear here.
            </Text>
          </View>
        ) : (
          <View style={styles.list}>
            {notifications.map((notification) => (
              <TouchableOpacity
                key={notification.id}
                style={[styles.card, !notification.read && styles.cardUnread]}
                onPress={() => markAsRead(notification.id)}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.iconWrap,
                    { backgroundColor: getColorForType(notification.type) + '20' },
                  ]}
                >
                  <Ionicons
                    name={getIconForType(notification.type)}
                    size={20}
                    color={getColorForType(notification.type)}
                  />
                </View>
                <View style={styles.cardContent}>
                  <View style={styles.cardHeader}>
                    <Text style={styles.cardTitle}>{notification.title}</Text>
                    {!notification.read && <View style={styles.unreadDot} />}
                  </View>
                  <Text style={styles.cardMessage}>{notification.message}</Text>
                  <Text style={styles.cardTime}>{notification.time}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function createStyles(colors: ReturnType<typeof useTheme>['colors']) {
  return StyleSheet.create({
    safe: { flex: 1, backgroundColor: colors.background },
    scroll: { flex: 1 },

    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      paddingHorizontal: 20,
      paddingTop: 16,
      paddingBottom: 20,
    },
    title: {
      fontSize: 28,
      fontWeight: '800',
      color: colors.textPrimary,
    },
    subtitle: {
      fontSize: 14,
      color: colors.textMuted,
      marginTop: 4,
    },
    markAllBtn: {
      paddingVertical: 8,
      paddingHorizontal: 12,
    },
    markAllText: {
      fontSize: 14,
      fontWeight: '600',
      color: colors.primary,
    },

    empty: {
      alignItems: 'center',
      paddingVertical: 60,
      paddingHorizontal: 40,
    },
    emptyTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: colors.textPrimary,
      marginTop: 16,
    },
    emptyText: {
      fontSize: 14,
      color: colors.textMuted,
      textAlign: 'center',
      marginTop: 8,
      lineHeight: 20,
    },

    list: {
      paddingHorizontal: 20,
      gap: 12,
      paddingBottom: 20,
    },
    card: {
      flexDirection: 'row',
      backgroundColor: colors.cardBg,
      borderRadius: Radius.lg,
      padding: 16,
      gap: 12,
      ...Shadow.card,
    },
    cardUnread: {
      borderLeftWidth: 3,
      borderLeftColor: colors.primary,
    },
    iconWrap: {
      width: 40,
      height: 40,
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
    },
    cardContent: {
      flex: 1,
    },
    cardHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    cardTitle: {
      fontSize: 15,
      fontWeight: '700',
      color: colors.textPrimary,
    },
    unreadDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: colors.primary,
    },
    cardMessage: {
      fontSize: 13,
      color: colors.textSecondary,
      marginTop: 4,
      lineHeight: 18,
    },
    cardTime: {
      fontSize: 12,
      color: colors.textMuted,
      marginTop: 8,
    },
  });
}
