import { AntDesign, FontAwesome, Octicons } from "@expo/vector-icons";
import { Image, Text, View } from "react-native";
import { styles } from "./style";

export function Footer() {
  return (
    <View style={styles.container}>
      <View style={styles.box1}>
        <Image
          source={{
            uri: "https://www.petsupport.com.br/wp-content/uploads/2022/02/pelo-do-gato-1024x640.jpg",
          }}
          style={styles.image}
        />
        <View>
          <Text style={styles.music}> Lorem Ipsum </Text>
          <Text style={styles.artist}> Dolor sit amet</Text>
        </View>
      </View>

      <View style={styles.icons}>
        <Octicons name="device-desktop" size={22} color="white" />
        <AntDesign name="plus-circle" size={22} color="white" />
        <FontAwesome name="play" size={22} color="white" />
      </View>
    </View>
  );
}
