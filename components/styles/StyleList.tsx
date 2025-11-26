import React, { useState } from "react";
import { View, StyleSheet, ScrollView, Pressable, Text } from "react-native";
import { useAppTheme } from "@/hooks/use-theme-color";
import { Style } from "@/interfaces/styles";
import StyleGrid from "./StyleGrid";
import { router } from "expo-router";
import { Button } from "../Button";

interface ChooseStyleListScreenProps {
  stylesList?: Style[];
  credits?: number;
  onBackPress?: () => void;
  onStylesListelect?: (worldId: string) => void;
}

export default function ChooseStyleListScreen({
  stylesList = [],
  credits = 36,
  onBackPress,
  onStylesListelect,
}: ChooseStyleListScreenProps) {
  const theme = useAppTheme();
  const [selectedWorldId, setSelectedWorldId] = useState<string | undefined>();

  const handleWorldPress = (worldId: string) => {
    setSelectedWorldId(worldId);
    onStylesListelect?.(worldId);
  };

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <Text style={[styles.header, { color: theme.colors.text }]}>
        Pick Your Style
      </Text>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <StyleGrid
          stylesList={stylesList}
          selectedWorldId={selectedWorldId}
          onWorldPress={handleWorldPress}
          sectionTitle="Pick Your Style"
        />
      </ScrollView>

      <View
        style={{
          position: "absolute",
          left: 20,
          bottom: 40,
          right: 20,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Button
          onPress={() => {
            router.push(`/heros/${selectedWorldId}`);
          }}
          style={{
            padding: 8,
            borderRadius: 50,
            width: 300,
          }}
          title="Next"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

    position: "relative",
  },
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    fontSize: 22,
    fontWeight: "700",
    fontFamily: "Raleway-SemiBold",
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
});
