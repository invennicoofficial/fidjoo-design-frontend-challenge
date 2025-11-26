import { StyleSheet } from "react-native";
import { Tabs, TabList, TabTrigger, TabSlot } from "expo-router/ui";
import { CustomTabButton } from "@/components/common/CustomTabsButton";

export default function Layout() {
  return (
    <Tabs>
      <TabSlot />
      <TabList style={styles.tabList}>
        <TabTrigger name="home" href="/" asChild>
          <CustomTabButton icon="home">Home</CustomTabButton>
        </TabTrigger>
        <TabTrigger name="add" href="/creation" asChild>
          <CustomTabButton icon="add"></CustomTabButton>
        </TabTrigger>
        <TabTrigger name="book" href="/story" asChild>
          <CustomTabButton icon="book"></CustomTabButton>
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabList: {
    display: "flex",
    position: "absolute",
    bottom: 32,
    left: "25%",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "seagreen",
    borderRadius: 100,
    backgroundColor: "white",
    // width: "100%",
    marginHorizontal: "auto",
    padding: 8,
  },
});
