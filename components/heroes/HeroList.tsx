import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useAppTheme } from "@/hooks/use-theme-color";
import data from "@/assets/data/choices.json";
import { router, useGlobalSearchParams } from "expo-router";
import { HeroCarousel } from "./HeroCarousel";
import { Button } from "../Button";

export default function HeroLists() {
  const theme = useAppTheme();
  const [selectedHero, setSelectedHero] = useState<string>("1");

  const { style_id } = useGlobalSearchParams();

  const heros = data?.filter(
    (item) => item.type === "hero" && item.style === style_id
  );

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
      paddingTop: 20,
    },
    selectedInfo: {
      paddingHorizontal: 20,
      paddingVertical: 16,
      backgroundColor: "rgba(77, 168, 255, 0.1)",
      marginHorizontal: 20,
      borderRadius: 12,
      marginBottom: 20,
    },
    infoLabel: {
      color: theme.colors.text,
      fontSize: 14,
      fontWeight: "600",
      marginBottom: 4,
      fontFamily: "Raleway-SemiBold",
    },
    infoValue: {
      color: theme.colors.tertiary,
      fontSize: 16,
      fontWeight: "700",
      fontFamily: "Baloo-Bold",
    },
  });

  return (
    <View style={styles.container}>
      <HeroCarousel
        heroes={heros.map((hero) => ({
          id: hero.id,
          name: hero.name,
          imageUrl: hero.image,
        }))}
        title="Pick Your Hero"
        selectedHeroId={selectedHero}
        onHeroSelect={setSelectedHero}
      />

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
            router.push(`/books/${selectedHero}`);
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
