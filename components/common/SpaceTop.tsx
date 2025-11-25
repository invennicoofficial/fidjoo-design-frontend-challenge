import { View, Text, Platform } from "react-native";
import React from "react";

export default function SpaceTop() {
  const height = Platform.OS === "ios" ? 48 : 24;

  return <View style={{ height }} />;
}
