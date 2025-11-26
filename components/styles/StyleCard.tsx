import React, { useState } from "react";
import { View, Text, Image, StyleSheet, Pressable } from "react-native";
import { useAppTheme } from "@/hooks/use-theme-color";
import { StyleCardProps } from "@/interfaces/styles";
import { router } from "expo-router";

export default function StyleCard({
  idx,
  id,
  name,
  display_name,
  image,
  isSelected,
  onPress,
}: StyleCardProps) {
  const theme = useAppTheme();

  const styles = StyleSheet.create({
    card: {
      borderRadius: 16,
      overflow: "hidden",
      padding: 8,
      borderWidth: 2,
      borderColor: isSelected ? theme.colors.border : theme.colors.primary,
      backgroundColor: isSelected ? theme.colors.primary : theme.colors.card,
      shadowColor: isSelected ? theme.colors.tertiary : theme.colors.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: isSelected ? 0.5 : 0.2,
      shadowRadius: 8,
      elevation: isSelected ? 12 : 6,
    },
    imageContainer: {
      width: "100%",
      height: 140,
      borderRadius: 8,
      overflow: "hidden",
    },
    image: {
      width: "100%",
      height: "100%",
      borderWidth: 0.8,
      borderColor: theme.colors.primary,
      borderRadius: 8,
    },
    titleContainer: {
      paddingVertical: 12,
      paddingHorizontal: 12,
      alignItems: "center",
    },
    title: {
      color: theme.colors.text,
      fontSize: 14,
      fontWeight: "600",
      textAlign: "center",
      fontFamily: "Baloo-SemiBold",
    },
    selectionIndicator: {
      position: "absolute",
      top: 8,
      right: 8,
      width: 28,
      height: 28,
      borderRadius: 14,
      backgroundColor: isSelected ? theme.colors.tertiary : "transparent",
      justifyContent: "center",
      alignItems: "center",
      shadowColor: theme.colors.tertiary,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.4,
      shadowRadius: 4,
      elevation: 4,
    },
    checkmark: {
      fontSize: 16,
      color: theme.colors.background,
      fontWeight: "bold",
    },
  });

  return (
    <Pressable
      onPress={!onPress ? () => router.push(`/heros/${id}`) : onPress}
      style={({ pressed }) => [
        styles.card,
        {
          opacity: pressed ? 0.8 : 1,
          transform: [{ scale: pressed ? 0.95 : 1 }],
        },
      ]}
    >
      <View style={styles.imageContainer}>
        <Image
          // TODO: add default image because sometimes the image is not loaded
          // source={{ uri: image || "https://placehold.co/400x300" }}
          source={{
            uri: "https://lvotwwcviiizjbfqxbsn.supabase.co/storage/v1/object/public/book-images/cefbde3c-30e5-43a4-b011-b0ea947d3ea2_862572c0-df66-4002-a1f4-4be54b0945d3_pagecover_cover_20251031_203705_339912.png",
          }}
          style={styles.image}
        />
        {isSelected && (
          <View style={styles.selectionIndicator}>
            <Text style={styles.checkmark}>✓</Text>
          </View>
        )}
      </View>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>{display_name}</Text>
      </View>
    </Pressable>
  );
}
