import React from "react";
import { View, Text, Image, StyleSheet, Pressable } from "react-native";
import { useAppTheme } from "@/hooks/use-theme-color";

interface StoryCardProps {
  id: string;
  title: string;
  imageUrl: string;
  onPress?: () => void;
}

export default function StoryCard({
  title,
  imageUrl,
  onPress,
}: StoryCardProps) {
  const theme = useAppTheme();

  const styles = StyleSheet.create({
    card: {
      width: 180,
      height: 220,
      borderRadius: 16,
      borderWidth: 2,
      borderColor: theme.colors.primary,
      overflow: "hidden",
      marginRight: 16,
      backgroundColor: theme.colors.card,
      shadowColor: theme.colors.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 8,
      elevation: 6,
    },
    imageContainer: {
      flex: 1,
      overflow: "hidden",
      padding: 8,
    },
    image: {
      width: "100%",
      height: "100%",
      borderWidth: 0.5,
      borderColor: theme.colors.border,
      borderRadius: 8,
    },
    titleContainer: {
      paddingVertical: 12,
      paddingHorizontal: 12,
      backgroundColor: theme.colors.background,
    },
    title: {
      color: theme.colors.text,
      fontSize: 16,
      fontWeight: "600",
      textAlign: "center",
      fontFamily: "Baloo-SemiBold",
    },
  });

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        {
          opacity: pressed ? 0.8 : 1,
          transform: [{ scale: pressed ? 0.95 : 1 }],
        },
      ]}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: imageUrl }} style={styles.image} />
      </View>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>{title}</Text>
      </View>
    </Pressable>
  );
}
