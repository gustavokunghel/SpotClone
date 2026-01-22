/* eslint-disable import/no-unresolved */
import { colors } from "@/styles/themes";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingLeft: 16,
    marginBottom: 40,
  },
  title: {
    fontWeight: "bold",
    fontSize: 22,
    color: colors.text,
    paddingBottom: 16,
  },
  container2: {
    flexDirection: "row",
    gap: 12,
    flexWrap: "nowrap",
  },
  imageDiv: {
    flex: 1,
    flexDirection: "column",
  },

  image: {
    width: 145,
    height: 140,
    borderRadius: 6,
    gap: 12,
  },

  imageText: {
    color: colors.text2,
    fontSize: 12,
    paddingTop: 16,
    gap: 12,
  },
});
