import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { useAppTheme } from "@/hooks/use-theme-color";
import Header from "./Header";
import { ProgressIndicator } from "./ProgressIndicator";

interface CompleteHeaderLayoutProps {
  title: string;
  credits: number;
  currentStep: number;
  totalSteps: number;
  onBackPress?: () => void;
  onCreditsPress?: () => void;
  showBackButton?: boolean;
  showCredits?: boolean;
  testID?: string;
}

export function CompleteHeaderLayout({
  title,
  credits,
  currentStep,
  totalSteps,
  onBackPress,
  onCreditsPress,
  showBackButton = true,
  showCredits = true,
  testID,
}: CompleteHeaderLayoutProps) {
  return (
    <View testID={testID}>
      <Header
        title={title}
        credits={credits}
        onBackPress={onBackPress}
        onCreditsPress={onCreditsPress}
        showBackButton={showBackButton}
        showCredits={showCredits}
      />
      <ProgressIndicator totalSteps={totalSteps} currentStep={currentStep} />
    </View>
  );
}
