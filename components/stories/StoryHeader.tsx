import React from "react";
import { View, Text, ScrollView, StyleSheet, Pressable } from "react-native";
import { useAppTheme } from "@/hooks/use-theme-color";
import { StoriesHeaderProps, Story } from "@/interfaces/stories";

export default function StoriesHeader({
  title = "My Stories",
  onViewAll,
}: StoriesHeaderProps) {
  const theme = useAppTheme();

  return (
    <View style={styles.header}>
      <Text style={[styles.title, { color: theme.colors.text }]}>{title}</Text>
      <Pressable onPress={onViewAll} style={styles.viewAllButton}>
        <Text style={[styles.viewAllText, { color: theme.colors.primary }]}>
          View All
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    fontFamily: "Baloo-Bold",
  },
  viewAllButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: "600",
    fontFamily: "Raleway-SemiBold",
  },
});
