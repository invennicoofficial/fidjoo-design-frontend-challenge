import React from "react";
import MakeAdenture from "@/components/home/MakeAdeventure";
import { ThemedView } from "@/components/ThemedView";
import WelcomeHeader from "@/components/home/Welcome";
import StoriesList from "@/components/stories/StoryList";
import stories from "@/assets/data/book.json";
import { Story } from "@/interfaces/stories";
import { useRouter } from "expo-router";
import SpaceTop from "@/components/common/SpaceTop";
import { useTheme } from "@react-navigation/native";
import { AppTheme } from "@/constants/theme";

export default function HomeScreen() {
  const theme = useTheme() as AppTheme;

  const router = useRouter();

  return (
    <ThemedView style={[{ backgroundColor: theme.colors.background }]}>
      <SpaceTop />
      <WelcomeHeader
        id="0"
        credits={36}
        idx={0}
        subtitle="Ready to Create a New Story"
      />
      <MakeAdenture
        onPress={() => router.push("/styles")}
        title="Let's make your next"
        subtitle="magical adventure"
        borderColor="#00a8ff"
        accentColor="#00d4ff"
        textColor="#f0d700"
        subtitleColor="#f0d700"
      />

      <StoriesList
        stories={[...stories] as Story[]}
        onStoryPress={(id: string) => router.push(`/books/${id}`)}
        onViewAll={() => router.push("/books/my-stories")}
      />
    </ThemedView>
  );
}
