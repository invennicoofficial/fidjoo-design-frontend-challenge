import React, { useRef, useState } from "react";
import { View, Text, ScrollView, StyleSheet, Dimensions } from "react-native";
import { useAppTheme } from "@/hooks/use-theme-color";
import HeroCard from "./HeroCard";

const { width: screenWidth } = Dimensions.get("window");

interface SectionTitleProps {
  title: string;
}

function SectionTitle({ title }: SectionTitleProps) {
  const theme = useAppTheme();

  const styles = StyleSheet.create({
    title: {
      color: theme.colors.text,
      fontSize: 22,
      fontWeight: "700",
      fontFamily: "Baloo-Bold",
      paddingHorizontal: 20,
      paddingVertical: 16,
      marginBottom: 8,
    },
  });

  return <Text style={styles.title}>{title}</Text>;
}

interface Hero {
  id: string;
  name: string;
  imageUrl: string;
}

interface HeroCarouselProps {
  heroes?: Hero[];
  title?: string;
  selectedHeroId?: string;
  onHeroSelect?: (heroId: string) => void;
  snapToInterval?: boolean;
  testID?: string;
}

export function HeroCarousel({
  heroes = [],
  title = "Pick Your Hero",
  selectedHeroId,
  onHeroSelect,
  snapToInterval = true,
  testID,
}: HeroCarouselProps) {
  const theme = useAppTheme();
  const scrollViewRef = useRef<ScrollView>(null);
  const [focusedIndex, setFocusedIndex] = useState(0);

  const screenWidthValue = screenWidth ?? 375;
  const cardWidth = screenWidthValue * 0.65 + 16;

  const handleScroll = (event: any) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(contentOffsetX / cardWidth);
    setFocusedIndex(Math.max(0, Math.min(index, heroes.length - 1)));
  };

  const handleHeroPress = (heroId: string) => {
    onHeroSelect?.(heroId);
    const index = heroes.findIndex((h) => h.id === heroId);
    scrollViewRef.current?.scrollTo({
      x: index * cardWidth,
      animated: true,
    });
  };

  const styles = StyleSheet.create({
    container: {
      backgroundColor: theme.colors.background,
    },
    scrollViewContent: {
      paddingHorizontal: 20,
      paddingVertical: 12,
    },
    emptyState: {
      paddingHorizontal: 20,
      paddingVertical: 24,
      alignItems: "center",
    },
    emptyText: {
      color: theme.colors.text,
      fontSize: 16,
      fontFamily: "Raleway-Regular",
    },
  });

  return (
    <View style={styles.container} testID={testID}>
      <SectionTitle title={title} />

      {heroes.length > 0 ? (
        <ScrollView
          ref={scrollViewRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollViewContent}
          scrollEventThrottle={16}
          decelerationRate="fast"
          snapToInterval={snapToInterval ? cardWidth : undefined}
          onScroll={handleScroll}
          snapToAlignment="start"
        >
          {heroes.map((hero, index) => (
            <HeroCard
              key={hero.id}
              id={hero.id}
              name={hero.name}
              imageUrl={hero.imageUrl}
              isSelected={selectedHeroId === hero.id}
              isFocused={focusedIndex === index}
              onPress={() => handleHeroPress(hero.id)}
            />
          ))}
        </ScrollView>
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No heroes available</Text>
        </View>
      )}
    </View>
  );
}
