import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";

interface MakeAdentureProps {
  onPress: () => void;
  title?: string;
  subtitle?: string;
  backgroundColor?: string;
  borderColor?: string;
  accentColor?: string;
  textColor?: string;
  subtitleColor?: string;
}

export default function MakeAdenture({
  onPress,
  title = "Let's make your next",
  subtitle = "magical adventure",
  backgroundColor = "transparent",
  borderColor = "#00a8ff",
  accentColor = "#00d4ff",
  textColor = "#e8d700",
  subtitleColor = "#e8d700",
}: MakeAdentureProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        {
          backgroundColor,
          borderColor,
          opacity: pressed ? 0.8 : 1,
        },
      ]}
    >
      <View style={[styles.buttonContainer, { backgroundColor: accentColor }]}>
        <Text style={[styles.plusIcon, { color: "white" }]}>+</Text>
      </View>

      <Text style={[styles.title, { color: textColor }]}>{title}</Text>
      <Text style={[styles.subtitle, { color: subtitleColor }]}>
        {subtitle}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "90%",
    alignSelf: "center",
    paddingVertical: 40,
    paddingHorizontal: 30,
    borderRadius: 20,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  buttonContainer: {
    width: 80,
    height: 80,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  plusIcon: {
    fontSize: 48,
    fontWeight: "300",
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
});
