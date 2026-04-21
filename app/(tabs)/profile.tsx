import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Switch,
  Alert,
} from 'react-native';
import { useMemo, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/context/theme-context';
import { Radius, Shadow } from '@/constants/theme';
import { toast } from '@/lib/toast';
import { registerForPushNotifications } from '@/lib/notifications';
import { useAuth } from '@/context/auth';

export default function ProfileScreen() {
  const { colors, isDark, toggleTheme } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { user, signOut } = useAuth();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [pushToken, setPushToken] = useState<string | null>(null);

  const displayName =
    user?.user_metadata?.full_name ??
    user?.user_metadata?.name ??
    user?.email?.split('@')[0] ??
    'User';

  const avatarInitial = displayName.charAt(0).toUpperCase();

  const handleToggleNotifications = async (value: boolean) => {
    setNotificationsEnabled(value);
    if (value) {
      const token = await registerForPushNotifications();
      setPushToken(token);
      if (!token) {
        toast.error('Please enable notifications in your device settings.', 'Permission denied');
        setNotificationsEnabled(false);
      }
    }
  };

  const handleSignOut = () => {
    Alert.alert('Sign out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign out', style: 'destructive', onPress: () => signOut() },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header card */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{avatarInitial}</Text>
          </View>
          <Text style={styles.userName}>{displayName}</Text>
          {user?.email ? <Text style={styles.userEmail}>{user.email}</Text> : null}
          {user?.app_metadata?.provider ? (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {user.app_metadata.provider === 'google' ? '🔐 Google Account' : '📧 Email Account'}
              </Text>
            </View>
          ) : null}
        </View>

        {/* Appearance */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Appearance</Text>
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Ionicons
                name={isDark ? 'moon' : 'sunny'}
                size={20}
                color={colors.textSecondary}
              />
              <View style={styles.settingText}>
                <Text style={styles.settingLabel}>Dark Mode</Text>
                <Text style={styles.settingDesc}>
                  {isDark ? 'Dark theme active' : 'Light theme active'}
                </Text>
              </View>
            </View>
            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#fff"
            />
          </View>
        </View>

        {/* Notifications */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications</Text>
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Ionicons name="notifications-outline" size={20} color={colors.textSecondary} />
              <View style={styles.settingText}>
                <Text style={styles.settingLabel}>Push Notifications</Text>
                <Text style={styles.settingDesc}>Receive updates and alerts</Text>
              </View>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={handleToggleNotifications}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#fff"
            />
          </View>
          {pushToken && (
            <View style={styles.tokenRow}>
              <Text style={styles.tokenLabel}>Push Token Registered</Text>
              <Ionicons name="checkmark-circle" size={16} color={colors.positive} />
            </View>
          )}
        </View>

        {/* Account Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          {/* TODO: Add your account settings here
              Examples:
              - Edit profile
              - Change password
              - Privacy settings
              - Language preferences
              - Connected accounts
          */}
          <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
            <Ionicons name="person-outline" size={20} color={colors.textSecondary} />
            <Text style={styles.menuLabel}>Edit Profile</Text>
            <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
            <Ionicons name="lock-closed-outline" size={20} color={colors.textSecondary} />
            <Text style={styles.menuLabel}>Privacy & Security</Text>
            <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
            <Ionicons name="language-outline" size={20} color={colors.textSecondary} />
            <Text style={styles.menuLabel}>Language</Text>
            <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
          </TouchableOpacity>
        </View>

        {/* About */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          {[
            { label: 'Version', value: '1.0.0' },
            { label: 'Build', value: 'Development' },
          ].map((item) => (
            <View key={item.label} style={styles.infoRow}>
              <Text style={styles.infoLabel}>{item.label}</Text>
              <Text style={styles.infoValue}>{item.value}</Text>
            </View>
          ))}
        </View>

        {/* Sign out */}
        <TouchableOpacity style={styles.signOutBtn} onPress={handleSignOut} activeOpacity={0.85}>
          <Ionicons name="log-out-outline" size={20} color={colors.negative} />
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>

        {/* Footer */}
        <View style={styles.footer}>
          <Ionicons name="apps" size={18} color={colors.textMuted} />
          <Text style={styles.footerText}>MyApp · Version 1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function createStyles(colors: ReturnType<typeof useTheme>['colors']) {
  return StyleSheet.create({
    safe: { flex: 1, backgroundColor: colors.background },

    profileCard: {
      margin: 20,
      backgroundColor: colors.primary,
      borderRadius: Radius.xl,
      padding: 24,
      alignItems: 'center',
    },
    avatar: {
      width: 72,
      height: 72,
      borderRadius: 36,
      backgroundColor: 'rgba(0,0,0,0.12)',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 12,
    },
    avatarText: { fontSize: 28, fontWeight: '800', color: colors.onPrimary },
    userName: { fontSize: 20, fontWeight: '800', color: colors.onPrimary },
    userEmail: { fontSize: 13, color: colors.onPrimary, opacity: 0.65, marginTop: 4 },
    badge: {
      marginTop: 10,
      backgroundColor: 'rgba(0,0,0,0.1)',
      paddingHorizontal: 12,
      paddingVertical: 5,
      borderRadius: Radius.full,
    },
    badgeText: { fontSize: 11, fontWeight: '600', color: colors.onPrimary },

    section: {
      marginHorizontal: 20,
      marginBottom: 20,
      backgroundColor: colors.cardBg,
      borderRadius: Radius.lg,
      padding: 16,
      ...Shadow.card,
    },
    sectionTitle: {
      fontSize: 13,
      fontWeight: '700',
      color: colors.textMuted,
      letterSpacing: 0.5,
      textTransform: 'uppercase',
      marginBottom: 12,
    },

    settingRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    settingInfo: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 },
    settingText: { flex: 1 },
    settingLabel: { fontSize: 14, fontWeight: '600', color: colors.textPrimary },
    settingDesc: { fontSize: 12, color: colors.textMuted, marginTop: 2 },

    tokenRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      marginTop: 10,
      paddingTop: 10,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
    tokenLabel: { fontSize: 12, color: colors.positive, fontWeight: '600' },

    menuItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 12,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
      gap: 12,
    },
    menuLabel: {
      flex: 1,
      fontSize: 14,
      fontWeight: '600',
      color: colors.textPrimary,
    },

    infoRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingVertical: 8,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    infoLabel: { fontSize: 13, color: colors.textSecondary },
    infoValue: {
      fontSize: 13,
      fontWeight: '600',
      color: colors.textPrimary,
      textAlign: 'right',
      flex: 1,
      marginLeft: 12,
    },

    signOutBtn: {
      marginHorizontal: 20,
      marginBottom: 8,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      borderWidth: 1.5,
      borderColor: colors.negative,
      borderRadius: Radius.lg,
      paddingVertical: 14,
    },
    signOutText: { fontSize: 15, fontWeight: '700', color: colors.negative },

    footer: {
      alignItems: 'center',
      paddingVertical: 24,
      flexDirection: 'row',
      justifyContent: 'center',
      gap: 6,
    },
    footerText: { fontSize: 13, color: colors.textMuted },
  });
}
