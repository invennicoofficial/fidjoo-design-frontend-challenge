import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { useAppTheme } from "@/hooks/use-theme-color";
import { useRouter } from "expo-router";

// ============================================
// Back Button Component
// ============================================
interface BackButtonProps {
  onPress?: () => void;
  size?: number;
  testID?: string;
}

export default function BackButton({
  onPress,
  size = 48,
  testID,
}: BackButtonProps) {
  const theme = useAppTheme();

  const router = useRouter();

  const styles = StyleSheet.create({
    button: {
      width: size,
      height: size,
      borderRadius: size / 2,
      borderWidth: 2,
      borderColor: theme.colors.primary,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "transparent",
      shadowColor: theme.colors.primary,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 4,
      elevation: 3,
    },
    icon: {
      fontSize: size * 0.5,
      color: theme.colors.text,
      fontWeight: "600",
    },
  });

  return (
    <Pressable
      onPress={onPress ? onPress : () => router.back()}
      testID={testID}
      style={({ pressed }) => [
        styles.button,
        {
          opacity: pressed ? 0.7 : 1,
          transform: [{ scale: pressed ? 0.95 : 1 }],
        },
      ]}
    >
      <Text style={styles.icon}>←</Text>
    </Pressable>
  );
}
