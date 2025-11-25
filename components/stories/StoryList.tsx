import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { useAppTheme } from "@/hooks/use-theme-color";
import { Story } from "@/interfaces/stories";
import StoryCard from "./StoryCard";
import StoriesHeader from "./StoryHeader";

interface StoriesListProps {
  stories: Story[];
  onStoryPress?: (storyId: string) => void;
  onViewAll?: () => void;
  showHeader?: boolean;
  headerTitle?: string;
}

export default function StoriesList({
  stories,
  onStoryPress,
  onViewAll,
  showHeader = true,
  headerTitle = "My Stories",
}: StoriesListProps) {
  const theme = useAppTheme();

  return (
    <View>
      {showHeader && (
        <StoriesHeader title={headerTitle} onViewAll={onViewAll} />
      )}

      {stories.length > 0 ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollViewContent}
          scrollEventThrottle={16}
          decelerationRate="fast"
          snapToInterval={196}
        >
          {stories.map((story) => (
            <StoryCard
              key={story.id}
              id={story.id}
              title={story.title}
              imageUrl={story.cover_image}
              onPress={() => onStoryPress?.(story.id)}
            />
          ))}
        </ScrollView>
      ) : (
        <View style={styles.emptyState}>
          <Text style={[styles.emptyText, { color: theme.colors.text }]}>
            No stories yet
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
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
    fontSize: 16,
    fontFamily: "Raleway-Regular",
  },
});
