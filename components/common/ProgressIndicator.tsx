import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useAppTheme } from "@/hooks/use-theme-color";
interface StepIndicatorDotProps {
  isActive: boolean;
  isCompleted: boolean;
  size?: number;
}

function StepIndicatorDot({
  isActive,
  isCompleted,
  size = 32,
}: StepIndicatorDotProps) {
  const theme = useAppTheme();

  const getBackgroundColor = () => {
    if (isActive || isCompleted) {
      return theme.colors.tertiary;
    }
    return "rgba(77, 168, 255, 0.2)";
  };

  const styles = StyleSheet.create({
    dot: {
      width: size,
      height: size,
      borderRadius: size / 2,
      backgroundColor: getBackgroundColor(),
      justifyContent: "center",
      alignItems: "center",
      shadowColor:
        isActive || isCompleted ? theme.colors.tertiary : "transparent",
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: isActive || isCompleted ? 0.4 : 0,
      shadowRadius: isActive || isCompleted ? 6 : 0,
      elevation: isActive || isCompleted ? 8 : 0,
    },
    checkmark: {
      fontSize: size * 0.5,
      color: theme.colors.background,
      fontWeight: "bold",
    },
  });

  return (
    <View style={styles.dot}>
      {isCompleted ? <Text style={styles.checkmark}>✓</Text> : null}
    </View>
  );
}

// ============================================
// Connection Line Component
// ============================================
interface ConnectionLineProps {
  isActive: boolean;
  isCompleted: boolean;
}

function ConnectionLine({ isActive, isCompleted }: ConnectionLineProps) {
  const theme = useAppTheme();

  const getLineColor = () => {
    if (isActive || isCompleted) {
      return theme.colors.tertiary;
    }
    return "rgba(77, 168, 255, 0.2)";
  };

  const styles = StyleSheet.create({
    line: {
      flex: 1,
      height: 3,
      backgroundColor: getLineColor(),
      marginHorizontal: 4,
    },
  });

  return <View style={styles.line} />;
}

// ============================================
// Progress Indicator Component
// ============================================
interface ProgressIndicatorProps {
  totalSteps: number;
  currentStep: number;
  dotSize?: number;
  containerMarginHorizontal?: number;
  testID?: string;
}

export function ProgressIndicator({
  totalSteps,
  currentStep,
  dotSize = 32,
  containerMarginHorizontal = 20,
  testID,
}: ProgressIndicatorProps) {
  const theme = useAppTheme();

  const styles = StyleSheet.create({
    container: {
      marginHorizontal: containerMarginHorizontal,
      paddingVertical: 20,
      backgroundColor: theme.colors.background,
    },
    stepsContainer: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    stepWrapper: {
      alignItems: "center",
      flex: 1,
    },
    stepRow: {
      flexDirection: "row",
      alignItems: "center",
      flex: 1,
    },
  });

  const steps = Array.from({ length: totalSteps }, (_, i) => i + 1);

  return (
    <View style={styles.container} testID={testID}>
      <View style={styles.stepsContainer}>
        {steps.map((step, index) => {
          const isCompleted = step < currentStep;
          const isActive = step === currentStep;

          return (
            <View key={step} style={styles.stepRow}>
              {/* Step Dot */}
              <View style={styles.stepWrapper}>
                <StepIndicatorDot
                  isActive={isActive}
                  isCompleted={isCompleted}
                  size={dotSize}
                />
              </View>

              {index < steps.length - 1 && (
                <ConnectionLine
                  isActive={isActive || isCompleted}
                  isCompleted={isCompleted}
                />
              )}
            </View>
          );
        })}
      </View>
    </View>
  );
}
