import { Colors, Radius, Shadow } from "@/constants/theme";
import { useAuth } from "@/context/auth";
import { Ionicons } from "@expo/vector-icons";
import { Redirect, router } from "expo-router";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const FEATURES = [
  {
    icon: "shield-checkmark",
    label: "Auth",
    description: "Supabase + Google OAuth",
    positive: true,
  },
  {
    icon: "moon",
    label: "Theming",
    description: "Dark & light mode",
    positive: false,
  },
  {
    icon: "bar-chart",
    label: "Analytics",
    description: "Mixpanel + Sentry",
    positive: true,
  },
  {
    icon: "notifications",
    label: "Push",
    description: "Expo notifications",
    positive: false,
  },
];

export default function LandingScreen() {
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator color={Colors.primary} size="large" />
      </View>
    );
  }

  if (session) {
    return <Redirect href="/(tabs)" />;
  }

  return (
    <View style={styles.container}>
      {/* Logo */}
      <View style={styles.logoRow}>
        <Ionicons name="apps" size={22} color={Colors.textPrimary} />
        <Text style={styles.logoText}>
          My<Text style={styles.logoHighlight}>App</Text>
        </Text>
      </View>

      {/* Feature cards */}
      <View style={styles.cardsContainer}>
        <View style={styles.chartAccent} />
        <View style={styles.column}>
          <FeatureCard feature={FEATURES[0]} />
          <View style={{ height: 16 }} />
          <FeatureCard feature={FEATURES[2]} />
        </View>
        <View style={[styles.column, { marginTop: -32 }]}>
          <FeatureCard feature={FEATURES[1]} />
          <View style={{ height: 16 }} />
          <FeatureCard feature={FEATURES[3]} />
        </View>
      </View>

      {/* Bottom content */}
      <View style={styles.bottomSection}>
        <Text style={styles.heading}>
          Production-Ready{"\n"}Mobile Starter Kit
        </Text>
        <Text style={styles.subtitle}>
          Auth, theming, analytics, push notifications, and more — ready to
          customize for your app.
        </Text>

        <TouchableOpacity
          style={styles.ctaButton}
          onPress={() => router.push("/(auth)/login")}
          activeOpacity={0.85}
        >
          <Text style={styles.ctaText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function FeatureCard({ feature }: { feature: (typeof FEATURES)[number] }) {
  return (
    <View style={styles.card}>
      <View
        style={[
          styles.cardIcon,
          { backgroundColor: feature.positive ? "#E8FDD0" : "#E8EFFE" },
        ]}
      >
        <Ionicons
          name={feature.icon as any}
          size={16}
          color={feature.positive ? Colors.positive : Colors.primary}
        />
      </View>
      <Text style={styles.cardLabel}>{feature.label}</Text>
      <Text style={styles.cardDescription}>{feature.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.background,
  },

  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingTop: 64,
  },

  logoRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginBottom: 40,
  },
  logoText: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.textPrimary,
  },
  logoHighlight: {
    backgroundColor: Colors.primary,
    color: Colors.onPrimary,
    borderRadius: 4,
    overflow: "hidden",
  },

  cardsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 16,
    paddingHorizontal: 32,
    marginBottom: 16,
    height: 260,
    alignItems: "center",
  },
  column: {
    flex: 1,
  },
  chartAccent: {
    position: "absolute",
    right: 0,
    bottom: 0,
    width: "55%",
    height: 160,
    backgroundColor: Colors.primary,
    opacity: 0.12,
    borderTopLeftRadius: 80,
    borderTopRightRadius: 20,
  },

  card: {
    backgroundColor: Colors.cardBg,
    borderRadius: Radius.lg,
    padding: 14,
    alignItems: "center",
    gap: 4,
    ...Shadow.card,
  },
  cardIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 2,
  },
  cardLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: Colors.textPrimary,
  },
  cardDescription: {
    fontSize: 10,
    color: Colors.textSecondary,
    textAlign: "center",
  },

  bottomSection: {
    flex: 1,
    paddingHorizontal: 28,
    paddingBottom: 48,
    justifyContent: "flex-end",
  },
  heading: {
    fontSize: 28,
    fontWeight: "800",
    color: Colors.textPrimary,
    textAlign: "center",
    lineHeight: 36,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 36,
  },

  ctaButton: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.full,
    paddingVertical: 18,
    alignItems: "center",
  },
  ctaText: {
    fontSize: 16,
    fontWeight: "800",
    color: Colors.onPrimary,
  },
});
