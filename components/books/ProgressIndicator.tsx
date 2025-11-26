import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useAppTheme } from "@/hooks/use-theme-color";

interface ProgressIndicatorProps {
  current: number;
  total: number;
}

export default function ProgressIndicator({
  current,
  total,
}: ProgressIndicatorProps) {
  const theme = useAppTheme();

  const styles = StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      paddingHorizontal: 40,
    },
    text: {
      color: theme.colors.text,
      fontSize: 14,
      fontWeight: "600",
      fontFamily: "Raleway-SemiBold",
    },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        {current}/{total}
      </Text>
    </View>
  );
}
