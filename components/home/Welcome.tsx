import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useAppTheme } from "@/hooks/use-theme-color";
import child from "@/assets/data/child.json";
import avatars from "@/assets/data/avatars.json";
import { Image } from "expo-image";

interface WelcomeHeaderProps {
  idx: number;
  id: string;
  credits?: number;
  subtitle?: string;
}

export default function WelcomeHeader({
  id,
  credits = 0,
  subtitle = "Ready to Create a New Story",
}: WelcomeHeaderProps) {
  const theme = useAppTheme();

  const avatar = avatars.find((av) => Number(av.idx) === Number(id));
  const profile = child.find((ch) => Number(ch.idx) === Number(id));

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <Image
          source={{ uri: avatar?.url }}
          style={[
            styles.avatar,
            {
              borderColor: theme.colors.text,
              shadowColor: theme.colors.tertiary,
            },
          ]}
        />

        <View
          style={[
            styles.creditsBadge,
            {
              borderColor: theme.colors.primary,
              backgroundColor: theme.colors.card,
            },
          ]}
        >
          <Text style={{ fontSize: 18 }}>🌟</Text>
          <Text style={[styles.creditsText, { color: theme.colors.primary }]}>
            {credits} Credits
          </Text>
        </View>
      </View>

      {/* Bottom row: Welcome text */}
      <View style={styles.welcomeContainer}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Text style={[styles.welcomeTitle, { color: theme.colors.text }]}>
            Welcome {profile?.first_name}
          </Text>
          <Image
            source={require("@/assets/animations/handwave2.svg")}
            contentFit="contain"
            style={styles.handwave}
          />
        </View>
        <Text style={[styles.subtitle, { color: theme.colors.text }]}>
          {subtitle}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 24,
    paddingHorizontal: 20,
    borderRadius: 12,
    minHeight: 140,
    justifyContent: "space-between",
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 3,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  creditsBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderWidth: 2,

    borderRadius: 24,
  },
  creditsText: {
    fontWeight: "600",
    fontSize: 14,
    marginLeft: 8,
    fontFamily: "Raleway-SemiBold",
  },
  welcomeContainer: {
    gap: 8,
  },
  welcomeTitle: {
    fontSize: 28,
    fontWeight: "700",
    flexDirection: "row",
    alignItems: "center",
    fontFamily: "Baloo-Bold",
  },
  subtitle: {
    fontSize: 14,
    fontWeight: "500",
    fontFamily: "Raleway-Medium",
  },
  handwave: {
    width: 34,
    height: 34,
    marginLeft: 8,
  },
});
