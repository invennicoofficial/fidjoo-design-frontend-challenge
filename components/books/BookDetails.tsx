import React, { useState, useRef } from "react";
import { View, Text, StyleSheet, Dimensions, ScrollView } from "react-native";
import { VideoView, useVideoPlayer } from "expo-video";
import { useAppTheme } from "@/hooks/use-theme-color";
import { useGlobalSearchParams, useRouter } from "expo-router";
import book_pages from "@/assets/data/book_pages.json";
import BackButton from "@/components/common/BackButton";
import ActionButton from "./Actions";
import StoryContent from "./StoryContent";
import BottomControls from "./BottomControls";

const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

export default function BookDetailScreen() {
  const theme = useAppTheme();
  const router = useRouter();
  const { book_id } = useGlobalSearchParams<{ book_id: string }>();

  const bookPages = book_pages;
  // TODO: use this one later to fetch dynamic content
  // const bookPages = book_pages.filter((page) => page.book_id === book_id);

  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  if (!bookPages || bookPages.length === 0) {
    return (
      <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
        <Text>Loading...</Text>
      </View>
    );
  }

  const currentPage = bookPages[currentPageIndex];
  const totalPages = bookPages.length;
  const displayPageNumber = currentPageIndex + 1;

  const player = useVideoPlayer(currentPage.video_url, (player) => {
    player.loop = true;
    player.play();
  });

  const handleNextPage = () => {
    if (currentPageIndex < totalPages - 1) {
      setCurrentPageIndex(currentPageIndex + 1);
      setIsPlaying(false);
      if (videoRef.current) {
        player.pause();
      }
    }
  };

  const handlePreviousPage = () => {
    if (currentPageIndex > 0) {
      setCurrentPageIndex(currentPageIndex - 1);
      setIsPlaying(false);
      if (videoRef.current) {
        player.pause();
      }
    }
  };

  const handlePlayAudio = () => {
    if (isPlaying) {
      player.pause();
      setIsPlaying(false);
    } else {
      player.play();
      setIsPlaying(true);
    }
  };

  const handleToggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      {/* Video Section */}
      <View style={styles.imageContainer}>
        <VideoView
          ref={videoRef}
          style={styles.video}
          player={player}
          allowsFullscreen
          allowsPictureInPicture
        />

        {/* Back Button */}
        <View style={{ position: "absolute", top: 50, left: 16 }}>
          <BackButton onPress={() => router.back()} />
        </View>

        {/* Right Side Action Buttons */}
        <View style={styles.rightActionsContainer}>
          <ActionButton
            icon="share"
            onPress={handlePlayAudio}
            isActive={isPlaying}
          />
          <ActionButton icon="music" onPress={handleNextPage} />
          <ActionButton
            icon="heart"
            onPress={handleToggleFavorite}
            size={50}
            isActive={isFavorite}
          />
        </View>
      </View>

      {/* Content Section */}
      <View
        style={[
          styles.contentContainer,
          { backgroundColor: theme.colors.background },
        ]}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          <StoryContent
            title="The Jungle Mystery Quest"
            description={currentPage.page_text}
          />
        </ScrollView>

        {/* Bottom Controls */}
        <BottomControls
          currentPage={displayPageNumber}
          totalPages={totalPages}
          onPrevious={handlePreviousPage}
          onNext={handleNextPage}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imageContainer: {
    width: screenWidth,
    height: screenHeight * 0.65,
    overflow: "hidden",
    position: "relative",
    backgroundColor: "#000",
  },
  video: {
    width: "100%",
    height: "100%",
  },
  rightActionsContainer: {
    position: "absolute",
    right: 16,
    top: "80%",
    transform: [{ translateY: -120 }],
    gap: 16,
  },
  contentContainer: {
    flex: 1,

    padding: 0,
    margin: 0,
  },
});
