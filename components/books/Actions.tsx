import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { useAppTheme } from "@/hooks/use-theme-color";
import { Image } from "expo-image";

interface ActionButtonProps {
  icon: string;
  label?: string;
  onPress?: () => void;
  size?: number;
  isActive?: boolean;
}

export default function ActionButton({
  icon,
  label,
  onPress,
  size = 50,
  isActive = false,
}: ActionButtonProps) {
  const theme = useAppTheme();

  const styles = StyleSheet.create({
    container: {
      justifyContent: "center",
      alignItems: "center",
    },
    image: {
      width: size,
      height: size,
    },
    labelText: {
      color: theme.colors.primary,
      fontSize: 12,
      fontWeight: "600",
      marginTop: 8,
      textAlign: "center",
      fontFamily: "Raleway-SemiBold",
    },
  });

  const getIconSource = () => {
    switch (icon) {
      case "music":
        return require("@/assets/animations/Music.svg");
      case "heart":
        return require("@/assets/animations/Save_like.svg");
      case "share":
        return require("@/assets/animations/Share.svg");
      case "next":
        return require("@/assets/animations/Forward.svg");
      case "previous":
        return require("@/assets/animations/Backward.svg");
      default:
        return require("@/assets/animations/Forward.svg");
    }
  };

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        {
          opacity: pressed ? 0.8 : 1,
          transform: [{ scale: pressed ? 0.95 : 1 }],
        },
      ]}
    >
      <Image
        source={getIconSource()}
        style={styles.image}
        contentFit="contain"
      />
      {label && <Text style={styles.labelText}>{label}</Text>}
    </Pressable>
  );
}
