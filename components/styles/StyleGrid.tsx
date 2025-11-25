import React from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import { Style } from "@/interfaces/styles";
import StyleCard from "./StyleCard";

interface StyleGridProps {
  stylesList: Style[];
  selectedWorldId?: string;
  onWorldPress?: (worldId: string) => void;
  sectionTitle?: string;
}

export default function StyleGrid({
  stylesList,
  selectedWorldId,
  onWorldPress,
}: StyleGridProps) {
  const screenWidth = Dimensions.get("window").width;
  const cardWidth = (screenWidth - 60) / 2;

  const styles = StyleSheet.create({
    container: {
      paddingHorizontal: 20,
      marginBottom: 32,
    },
    grid: {
      gap: 16,
    },
    row: {
      flexDirection: "row",
      gap: 16,
    },
    cardWrapper: {
      width: cardWidth,
    },
  });

  const worldPairs = [];
  for (let i = 0; i < stylesList.length; i += 2) {
    worldPairs.push(stylesList.slice(i, i + 2));
  }

  return (
    <View style={styles.container}>
      {/* <SectionTitle title={sectionTitle} /> */}
      <View style={styles.grid}>
        {worldPairs.map((pair, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {pair.map((world) => (
              <View key={world.id} style={styles.cardWrapper}>
                <StyleCard
                  name={world.display_name}
                  idx={world.idx}
                  id={world.id}
                  display_name={world.display_name}
                  image={world.image}
                  isSelected={selectedWorldId === world.id}
                  onPress={() => onWorldPress?.(world.id)}
                />
              </View>
            ))}
            {pair.length === 1 && <View style={styles.cardWrapper} />}
          </View>
        ))}
      </View>
    </View>
  );
}
