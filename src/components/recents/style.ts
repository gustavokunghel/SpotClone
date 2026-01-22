import { colors } from "@/styles/themes";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    paddingBottom: 12,
    paddingTop: 20,
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
  bodyCards: {
    width: "46%",
    backgroundColor: colors.layout,
    height: 50,
    borderRadius: 3,
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
  },

  cardImage: {
    width: 50,
    height: 50,
    borderTopLeftRadius: 3,
    borderBottomLeftRadius: 3,
    borderStyle: "solid",
    borderColor: colors.background,
  },
  cards: {
    color: "#fff",
    fontFamily: "Inter_100Thin",
  },
});
