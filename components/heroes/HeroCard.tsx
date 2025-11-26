import React, { useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  Pressable,
  Dimensions,
  Animated,
} from "react-native";
import { useAppTheme } from "@/hooks/use-theme-color";

const { width: screenWidth } = Dimensions.get("window");

interface SelectionBadgeProps {
  isSelected: boolean;
  size?: number;
}

function SelectionBadge({ isSelected, size = 28 }: SelectionBadgeProps) {
  const theme = useAppTheme();

  const styles = StyleSheet.create({
    badge: {
      position: "absolute",
      top: 12,
      right: 12,
      width: size,
      height: size,
      borderRadius: size / 2,
      backgroundColor: isSelected ? theme.colors.tertiary : "transparent",
      justifyContent: "center",
      alignItems: "center",
      borderWidth: isSelected ? 0 : 2,
      borderColor: theme.colors.tertiary,
      shadowColor: theme.colors.tertiary,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: isSelected ? 0.4 : 0,
      shadowRadius: isSelected ? 6 : 0,
      elevation: isSelected ? 8 : 0,
    },
    checkmark: {
      fontSize: size * 0.6,
      color: theme.colors.background,
      fontWeight: "bold",
    },
  });

  return (
    <View style={styles.badge}>
      {isSelected && <Text style={styles.checkmark}>✓</Text>}
    </View>
  );
}

interface HeroCardProps {
  id: string;
  name: string;
  imageUrl: string;
  isSelected?: boolean;
  isFocused?: boolean;
  onPress?: () => void;
}

export default function HeroCard({
  id,
  name,
  imageUrl,
  isSelected = false,
  isFocused = false,
  onPress,
}: HeroCardProps) {
  const theme = useAppTheme();
  const scaleAnim = useRef(new Animated.Value(isFocused ? 1.08 : 0.88)).current;

  React.useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: isFocused ? 1.08 : 0.88,
      useNativeDriver: true,
      tension: 50,
      friction: 8,
    }).start();
  }, [isFocused, scaleAnim]);

  const cardWidth = screenWidth * 0.65;
  const cardHeight = cardWidth * 1.2;

  const styles = StyleSheet.create({
    container: {
      width: cardWidth,
      height: cardHeight,
      marginRight: 16,
      borderRadius: 24,
      overflow: "hidden",
      position: "relative",
    },
    card: {
      flex: 1,
      borderRadius: 24,
      borderWidth: 4,
      borderColor: isFocused ? theme.colors.primary : "rgba(77, 168, 255, 0.4)",
      backgroundColor: isFocused
        ? theme.colors.primary
        : "rgba(77, 168, 255, 0.2)",
      overflow: "hidden",
      shadowColor: theme.colors.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: isFocused ? 0.6 : 0.15,
      shadowRadius: isFocused ? 12 : 4,
      elevation: isFocused ? 16 : 4,
    },
    imageContainer: {
      flex: 0.75,
      overflow: "hidden",
    },
    image: {
      width: "100%",
      height: "100%",
      resizeMode: "cover",
      position: "absolute",
    },
    nameContainer: {
      flex: 0.25,
      paddingVertical: 12,
      paddingHorizontal: 16,
      justifyContent: "center",
      backgroundColor: isFocused
        ? theme.colors.primary
        : "rgba(77, 168, 255, 0.15)",
    },
    nameText: {
      color: isFocused ? theme.colors.background : theme.colors.text,
      fontSize: isFocused ? 16 : 14,
      fontWeight: isFocused ? "700" : "600",
      fontFamily: isFocused ? "Baloo-Bold" : "Baloo-SemiBold",
      textAlign: "center",
      fontStyle: isFocused ? "italic" : "normal",
    },
  });

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        {
          opacity: pressed ? 0.9 : 1,
        },
      ]}
    >
      <Animated.View
        style={[
          styles.card,
          {
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <View style={styles.imageContainer}>
          <Image source={{ uri: imageUrl }} style={styles.image} />
          <SelectionBadge isSelected={isSelected} size={32} />
        </View>
        <View style={styles.nameContainer}>
          <Text style={styles.nameText}>{name}</Text>
        </View>
      </Animated.View>
    </Pressable>
  );
}
