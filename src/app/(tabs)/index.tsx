import Content from "@/components/content";
import Content2 from "@/components/content2";
import Content3 from "@/components/content3";
import Content4 from "@/components/content4";
import Recents from "@/components/recents";
import { colors } from "@/styles/themes";
import { ScrollView, StyleSheet } from "react-native";

export default function Index() {
  return (
    <ScrollView style={styles.container}>
      <Recents />
      <Content />
      <Content2 />
      <Content3 />
      <Content4 />
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
