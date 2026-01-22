import { Footer } from "@/components/footer";
import Header from "@/components/header";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, View } from "react-native";

export default function Layout() {
  return (
    <>
      <View style={styles.container}>
        <Header />
      </View>
      <View style={styles.container2}>
        <Footer />
      </View>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: "#000000" },
        }}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 100,
    backgroundColor: "#000000ff",
    justifyContent: "flex-end",
  },
  container2: {
    zIndex: 1,
    width: 410,
    height: 50,
    position: "absolute",
    top: "88%",
    borderRadius: 6,
    flexDirection: "row",
    gap: 20,
    paddingLeft: 6,
  },
});
