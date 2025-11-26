import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useAppTheme } from "@/hooks/use-theme-color";

interface StoryContentProps {
  title: string;
  description: string;
}

export default function StoryContent({
  title,
  description,
}: StoryContentProps) {
  const theme = useAppTheme();

  const styles = StyleSheet.create({
    container: {
      paddingHorizontal: 20,
      paddingVertical: 24,
      backgroundColor: "rgba(0, 0, 0, 0.3)",
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
    },
    title: {
      color: theme.colors.text,
      fontSize: 20,
      fontWeight: "700",
      marginBottom: 12,
      fontFamily: "Baloo-Bold",
    },
    description: {
      color: theme.colors.text,
      fontSize: 14,
      lineHeight: 22,
      fontWeight: "500",
      fontFamily: "Raleway-Regular",
      opacity: 0.9,
    },
  });

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.background,
          borderTopWidth: 1,
          borderColor: theme.colors.primary,
        },
      ]}
    >
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}
