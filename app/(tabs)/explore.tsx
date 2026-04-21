import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { useMemo } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/context/theme-context';
import { Radius } from '@/constants/theme';

export default function ExploreScreen() {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Explore</Text>
          <Text style={styles.subtitle}>Discover new content</Text>
        </View>

        {/* TODO: Add your explore/discovery content here */}
        {/* Example sections you might add:
            - Featured items
            - Categories grid
            - Search functionality
            - Trending content
            - Recommendations
        */}

        <View style={styles.placeholder}>
          <View style={styles.iconWrap}>
            <Ionicons name="compass-outline" size={48} color={colors.primary} />
          </View>
          <Text style={styles.placeholderTitle}>Explore Content</Text>
          <Text style={styles.placeholderText}>
            This is a placeholder for your explore/discovery screen.
            Add categories, search, featured content, or any discovery
            features your app needs.
          </Text>
        </View>

        {/* Example: Category Cards */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <View style={styles.categoryGrid}>
            {['Category 1', 'Category 2', 'Category 3', 'Category 4'].map((cat, index) => (
              <View key={index} style={styles.categoryCard}>
                <Ionicons name="folder-outline" size={24} color={colors.primary} />
                <Text style={styles.categoryText}>{cat}</Text>
              </View>
            ))}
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

    placeholder: {
      marginHorizontal: 20,
      backgroundColor: colors.surface,
      borderRadius: Radius.lg,
      padding: 32,
      alignItems: 'center',
    },
    iconWrap: {
      width: 80,
      height: 80,
      borderRadius: 40,
      backgroundColor: colors.background,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 16,
    },
    placeholderTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: colors.textPrimary,
      marginBottom: 8,
    },
    placeholderText: {
      fontSize: 14,
      color: colors.textSecondary,
      textAlign: 'center',
      lineHeight: 20,
    },

    section: {
      marginTop: 24,
      paddingHorizontal: 20,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: colors.textPrimary,
      marginBottom: 12,
    },
    categoryGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 12,
    },
    categoryCard: {
      width: '47%',
      backgroundColor: colors.cardBg,
      borderRadius: Radius.md,
      padding: 16,
      alignItems: 'center',
      gap: 8,
    },
    categoryText: {
      fontSize: 14,
      fontWeight: '600',
      color: colors.textPrimary,
    },
  });
}
