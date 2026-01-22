import { ActivityIndicator, StyleSheet } from "react-native";
import { colors } from "../styles/themes";

export default function Loading() {
  return <ActivityIndicator style={styles.loading} color={colors.background} />;
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    color: "#000000",
    backgroundColor: colors.background,
  },
});
