import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { useAppTheme } from "@/hooks/use-theme-color";
import BackButton from "./BackButton";
import Credits from "./CreditsBadge";

interface HeaderProps {
  title: string;
  credits: number;
  onBackPress?: () => void;
  onCreditsPress?: () => void;
  showBackButton?: boolean;
  showCredits?: boolean;
  backButtonSize?: number;
  creditsSize?: "small" | "medium" | "large";
  testID?: string;
}

export default function Header({
  title,
  credits,
  onBackPress,
  onCreditsPress,
  showBackButton = true,
  showCredits = true,
  backButtonSize = 48,
  creditsSize = "medium",
  testID,
}: HeaderProps) {
  const theme = useAppTheme();

  const styles = StyleSheet.create({
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: 20,
      paddingVertical: 16,
      backgroundColor: theme.colors.background,
    },
    titleContainer: {
      flex: 1,
      alignItems: "center",
    },
    title: {
      color: theme.colors.text,
      fontSize: 20,
      fontWeight: "700",
      fontFamily: "Baloo-Bold",
    },
    placeholder: {
      width: backButtonSize,
    },
  });

  return (
    <View style={styles.header} testID={testID}>
      {showBackButton ? (
        <BackButton size={backButtonSize} />
      ) : (
        <View style={styles.placeholder} />
      )}

      <View style={styles.titleContainer}>
        <Text style={styles.title}>{title}</Text>
      </View>

      {showCredits ? (
        <Credits amount={credits} size={creditsSize} onPress={onCreditsPress} />
      ) : (
        <View style={styles.placeholder} />
      )}
    </View>
  );
}
