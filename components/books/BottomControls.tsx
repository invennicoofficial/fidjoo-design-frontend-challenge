import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Dimensions,
  ScrollView,
} from "react-native";
import { VideoView, useVideoPlayer } from "expo-video";
import { useAppTheme } from "@/hooks/use-theme-color";
import { ChevronLeft, Music2, Heart } from "lucide-react-native";
import { useGlobalSearchParams, useRouter } from "expo-router";
import book_pages from "@/assets/data/book_pages.json";
import BackButton from "@/components/common/BackButton";
import ActionButton from "./Actions";
import ProgressIndicator from "./ProgressIndicator";

const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

interface BottomControlsProps {
  currentPage: number;
  totalPages: number;
  onPrevious?: () => void;
  onNext?: () => void;
}

export default function BottomControls({
  currentPage,
  totalPages,
  onPrevious,
  onNext,
}: BottomControlsProps) {
  const styles = StyleSheet.create({
    container: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-end",
      paddingHorizontal: 20,
      paddingVertical: 44,
      gap: 12,
    },
    actionGroup: {
      justifyContent: "center",
      alignItems: "center",
    },
  });

  return (
    <View style={styles.container}>
      {/* Previous Button */}
      <View style={styles.actionGroup}>
        <ActionButton icon="previous" onPress={onPrevious} size={44} />
      </View>

      {/* Progress */}
      <ProgressIndicator current={currentPage} total={totalPages} />

      {/* Next Button */}
      <View style={styles.actionGroup}>
        <ActionButton icon="next" onPress={onNext} size={44} />
      </View>
    </View>
  );
}
