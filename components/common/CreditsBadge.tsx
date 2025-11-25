import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { useAppTheme } from "@/hooks/use-theme-color";
import { useTheme } from "@react-navigation/native";
import { AppTheme } from "@/constants/theme";

interface CreditsProps {
  amount: number;
  size?: "small" | "medium" | "large";
  onPress?: () => void;
  testID?: string;
}

export default function Credits({
  amount,
  size = "medium",
  onPress,
  testID,
}: CreditsProps) {
  const theme = useTheme() as AppTheme;

  const sizeConfig = {
    small: { padding: 6, fontSize: 12, iconSize: 14 },
    medium: { padding: 8, fontSize: 14, iconSize: 18 },
    large: { padding: 12, fontSize: 16, iconSize: 20 },
  };

  const config = sizeConfig[size];

  const styles = StyleSheet.create({
    badge: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: config.padding,
      paddingHorizontal: config.padding * 2,
      borderWidth: 2,
      borderColor: theme.colors.primary,
      borderRadius: 24,
      backgroundColor: "transparent",
      gap: 8,
      shadowColor: theme.colors.tertiary,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 4,
      elevation: 3,
    },
    icon: {
      fontSize: config.iconSize,
    },
    text: {
      color: theme.colors.primary,
      fontSize: config.fontSize,
      fontWeight: "600",
      fontFamily: "Raleway-SemiBold",
    },
  });

  return (
    <Pressable
      onPress={onPress}
      testID={testID}
      style={({ pressed }) => [
        styles.badge,
        {
          opacity: pressed ? 0.8 : 1,
        },
      ]}
    >
      <Text style={styles.icon}>🌟</Text>
      <Text style={styles.text}>{amount}</Text>
    </Pressable>
  );
}
