import { View, Text } from "react-native";
import React from "react";
import ChooseStyleListScreen from "@/components/styles/StyleList";
import data from "@/assets/data/choices.json";
import { Style } from "@/interfaces/styles";

export default function ChooseYourStyleScreen() {
  const styles = data?.filter((item) => item.type === "style");

  return (
    <>
      <ChooseStyleListScreen stylesList={styles as Style[]} />
    </>
  );
}
