import React from "react";
import { CompleteHeaderLayout } from "@/components/common/CompleHeaderLayout";
import { Slot } from "expo-router";
import SpaceTop from "@/components/common/SpaceTop";

export default function FlowLayout() {
  return (
    <>
      <SpaceTop />
      <CompleteHeaderLayout
        title="Choose Your World"
        credits={36}
        currentStep={1}
        totalSteps={4}
        onBackPress={() => " navigate()"}
      />
      <Slot />
    </>
  );
}
