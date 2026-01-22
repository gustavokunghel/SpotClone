import { colors } from "@/styles/themes";
import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function About2() {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={router.back} style={styles.button}>
        <Text style={styles.text}> Voltar </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.background,
  },
  text: { color: "#000", fontWeight: "bold" },

  button: {
    backgroundColor: colors.theme,
    width: 50,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
  },
});
