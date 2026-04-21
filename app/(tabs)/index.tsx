import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { useMemo, useState, useCallback } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/context/theme-context';
import { useAuth } from '@/context/auth';
import { Radius, Shadow } from '@/constants/theme';

export default function HomeScreen() {
  const { colors } = useTheme();
  const { user } = useAuth();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [refreshing, setRefreshing] = useState(false);

  const displayName =
    user?.user_metadata?.full_name ??
    user?.user_metadata?.name ??
    user?.email?.split('@')[0] ??
    'there';

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    // TODO: Add your refresh logic here
    // Example: await refetchData();
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setRefreshing(false);
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logo}>
            <Ionicons name="apps" size={22} color={colors.textPrimary} />
            <Text style={styles.logoText}>
              My<Text style={styles.logoAccent}>App</Text>
            </Text>
          </View>
        </View>

        {/* Welcome Card */}
        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeText}>Welcome back,</Text>
          <Text style={styles.welcomeName}>{displayName}</Text>
          <Text style={styles.welcomeSubtext}>
            This is your home screen. Customize it to fit your app&apos;s needs.
          </Text>
        </View>

        {/* TODO: Add your main content here
            Example sections you might add:
            - Dashboard widgets
            - Recent activity
            - Quick actions
            - Featured content
            - Statistics/metrics
        */}

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            {[
              { icon: 'search', label: 'Search', color: colors.primary },
              { icon: 'add-circle', label: 'Create', color: colors.positive },
              { icon: 'share', label: 'Share', color: colors.warning },
              { icon: 'settings', label: 'Settings', color: colors.textSecondary },
            ].map((action, index) => (
              <TouchableOpacity key={index} style={styles.actionCard} activeOpacity={0.7}>
                <View style={[styles.actionIcon, { backgroundColor: action.color + '20' }]}>
                  <Ionicons name={action.icon as any} size={24} color={action.color} />
                </View>
                <Text style={styles.actionLabel}>{action.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Stats Card */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Overview</Text>
          <View style={styles.statsCard}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>0</Text>
              <Text style={styles.statLabel}>Items</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>0</Text>
              <Text style={styles.statLabel}>Active</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>0</Text>
              <Text style={styles.statLabel}>Pending</Text>
            </View>
          </View>
        </View>

        {/* Recent Activity Placeholder */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <View style={styles.emptyState}>
            <Ionicons name="time-outline" size={40} color={colors.textMuted} />
            <Text style={styles.emptyTitle}>No recent activity</Text>
            <Text style={styles.emptyText}>
              Your recent activity will appear here.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function createStyles(colors: ReturnType<typeof useTheme>['colors']) {
  return StyleSheet.create({
    safe: { flex: 1, backgroundColor: colors.background },
    scroll: { flex: 1 },
    content: { paddingBottom: 20 },

    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 20,
      paddingTop: 16,
      paddingBottom: 12,
    },
    logo: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    logoText: { fontSize: 20, fontWeight: '700', color: colors.textPrimary },
    logoAccent: {
      backgroundColor: colors.primary,
      overflow: 'hidden',
      borderRadius: 3,
      paddingHorizontal: 1,
      color: colors.onPrimary,
    },

    welcomeCard: {
      marginHorizontal: 20,
      marginBottom: 20,
      backgroundColor: colors.primary,
      borderRadius: Radius.xl,
      padding: 24,
    },
    welcomeText: {
      fontSize: 14,
      color: colors.onPrimary,
      opacity: 0.8,
    },
    welcomeName: {
      fontSize: 24,
      fontWeight: '800',
      color: colors.onPrimary,
      marginTop: 4,
    },
    welcomeSubtext: {
      fontSize: 13,
      color: colors.onPrimary,
      opacity: 0.7,
      marginTop: 8,
      lineHeight: 18,
    },

    section: {
      marginHorizontal: 20,
      marginBottom: 20,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: colors.textPrimary,
      marginBottom: 12,
    },

    actionsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 12,
    },
    actionCard: {
      width: '47%',
      backgroundColor: colors.cardBg,
      borderRadius: Radius.lg,
      padding: 16,
      alignItems: 'center',
      ...Shadow.card,
    },
    actionIcon: {
      width: 48,
      height: 48,
      borderRadius: 24,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 8,
    },
    actionLabel: {
      fontSize: 14,
      fontWeight: '600',
      color: colors.textPrimary,
    },

    statsCard: {
      backgroundColor: colors.dark,
      borderRadius: Radius.lg,
      padding: 20,
      flexDirection: 'row',
      alignItems: 'center',
    },
    statItem: {
      flex: 1,
      alignItems: 'center',
    },
    statValue: {
      fontSize: 24,
      fontWeight: '800',
      color: '#FFFFFF',
    },
    statLabel: {
      fontSize: 12,
      color: '#9CA3AF',
      marginTop: 4,
    },
    statDivider: {
      width: 1,
      height: 32,
      backgroundColor: '#374151',
    },

    emptyState: {
      backgroundColor: colors.surface,
      borderRadius: Radius.lg,
      padding: 32,
      alignItems: 'center',
    },
    emptyTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.textPrimary,
      marginTop: 12,
    },
    emptyText: {
      fontSize: 13,
      color: colors.textMuted,
      textAlign: 'center',
      marginTop: 4,
    },
  });
}
