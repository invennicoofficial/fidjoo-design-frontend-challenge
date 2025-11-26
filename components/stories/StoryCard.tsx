import React, { useState } from "react";
import { View, Text, Image, StyleSheet, Pressable } from "react-native";
import { useAppTheme } from "@/hooks/use-theme-color";
import { useTheme } from "@react-navigation/native";
import { AppTheme } from "@/constants/theme";

interface StoryCardProps {
  id: string;
  title: string;
  imageUrl: string;
  onPress?: () => void;
}

const DUMMY_IMAGE = "https://via.placeholder.com/180x180?text=Story+Image";

export default function StoryCard({
  title,
  imageUrl,
  onPress,
}: StoryCardProps) {
  const theme = useTheme() as AppTheme;
  const [imageError, setImageError] = useState(false);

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
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: theme.colors.background,
    },
    image: {
      width: "100%",
      height: "100%",
      borderWidth: 0.8,
      borderColor: theme.colors.primary,
      borderRadius: 8,
    },
    placeholderContainer: {
      width: "100%",
      height: "100%",
      borderRadius: 8,
      borderWidth: 0.5,
      borderColor: theme.colors.border,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "rgba(77, 168, 255, 0.1)",
    },
    placeholderText: {
      color: theme.colors.primary,
      fontSize: 32,
      fontWeight: "300",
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

  const displayImageUrl = imageError || !imageUrl ? DUMMY_IMAGE : imageUrl;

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
        {imageError || !imageUrl ? (
          <View style={styles.placeholderContainer}>
            <Text style={styles.placeholderText}>📖</Text>
          </View>
        ) : (
          <Image
            source={{ uri: displayImageUrl }}
            style={styles.image}
            onError={() => setImageError(true)}
          />
        )}
      </View>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>{title}</Text>
      </View>
    </Pressable>
  );
}
