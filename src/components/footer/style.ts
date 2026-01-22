import { colors } from "@/styles/themes";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.layout,
    width: "98%",
    bottom: 16,
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
    opacity: 0.8,
  },

  box1: {
    paddingLeft: 6,
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  image: {
    width: 36,
    height: 36,
  },
  music: {
    color: colors.text,
  },
  artist: {
    color: colors.text2,
  },
  icons: {
    flex: 1,
    flexDirection: "row",
    width: 80,
    justifyContent: "flex-end",
    alignItems: "center",
    gap: 16,
    paddingRight: 20,
  },
});
