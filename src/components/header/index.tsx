import { colors } from "@/styles/themes";
import { useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from "react-native";

type Props = TouchableOpacityProps;

export default function Header({ ...props }: Props) {
  const [activeButton, setActiveButton] = useState<string | null>(null);

  const handleButtonPress = (buttonName: string) => {
    setActiveButton(buttonName);
  };

  return (
    <View style={styles.container}>
      <View style={styles.icone}>
        <Text style={styles.iconeText}>V</Text>
      </View>
      <View style={styles.textsView}>
        <TouchableOpacity
          onPress={() => handleButtonPress("tudo")}
          style={[
            styles.button,
            {
              backgroundColor: activeButton === "tudo" ? colors.theme : colors.layout,
            },
          ]}
          {...props}>
          <Text
            style={[
              styles.text,
              {
                color: activeButton === "tudo" ? colors.background : colors.text,
              },
            ]}>
            Music
          </Text>
        </TouchableOpacity>
      </View>
      <View style={styles.textsViewLarge}>
        <TouchableOpacity
          onPress={() => handleButtonPress("musica")}
          style={[
            styles.button,
            {
              backgroundColor: activeButton === "musica" ? colors.theme : colors.layout,
            },
          ]}
          {...props}>
          <Text
            style={[
              styles.text,
              {
                color: activeButton === "musica" ? colors.background : colors.text,
              },
            ]}>
            Podcasts & Shows
          </Text>
        </TouchableOpacity>
      </View>
      <View style={styles.textsView}>
        <TouchableOpacity
          onPress={() => handleButtonPress("podcasts")}
          style={[
            styles.button,
            {
              backgroundColor: activeButton === "podcasts" ? colors.theme : colors.layout,
            },
          ]}
          {...props}>
          <Text
            style={[
              styles.text,
              {
                color: activeButton === "podcasts" ? colors.background : colors.text,
              },
            ]}>
            Audiobooks
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: 12,
    gap: 12,
    paddingBottom: 6,
  },
  icone: {
    backgroundColor: colors.theme,
    borderRadius: "50%",
    width: 30,
    height: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  iconeText: {
    fontSize: 20,
    fontWeight: "500",
  },
  textsView: {
    flex: 1,
  },
  textsViewLarge: {
    flex: 1.5,
  },
  button: {
    borderRadius: 32,
    height: 40,
    justifyContent: "center",
    paddingHorizontal: 12,
    flexWrap: "nowrap",
  },
  text: {
    textAlign: "center",
    fontSize: 12,
  },
});
