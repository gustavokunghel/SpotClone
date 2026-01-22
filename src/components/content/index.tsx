import { Image, ScrollView, Text, View } from "react-native";
import { styles } from "./style";

export default function Content() {
  return (
    <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
      <View style={styles.container}>
        <Text style={styles.title}>Lorem ipsum dolor sit amet</Text>

        <View style={styles.container2}>
          <View style={styles.imageDiv}>
            <Image
              source={{
                uri: "https://www.petsupport.com.br/wp-content/uploads/2022/02/pelo-do-gato-1024x640.jpg",
              }}
              style={styles.image}
            />
            <Text style={styles.imageText}>Lorem ipsum dolor</Text>
          </View>

          <View style={styles.imageDiv}>
            <Image
              source={{
                uri: "https://www.petsupport.com.br/wp-content/uploads/2022/02/pelo-do-gato-1024x640.jpg",
              }}
              style={styles.image}
            />
            <Text style={styles.imageText}>Lorem ipsum dolor</Text>
          </View>

          <View style={styles.imageDiv}>
            <Image
              source={{
                uri: "https://www.petsupport.com.br/wp-content/uploads/2022/02/pelo-do-gato-1024x640.jpg",
              }}
              style={styles.image}
            />
            <Text style={styles.imageText}>Lorem ipsum dolor</Text>
          </View>

          <View style={styles.imageDiv}>
            <Image
              source={{
                uri: "https://www.petsupport.com.br/wp-content/uploads/2022/02/pelo-do-gato-1024x640.jpg",
              }}
              style={styles.image}
            />
            <Text style={styles.imageText}>Lorem ipsum dolor</Text>
          </View>

          <View style={styles.imageDiv}>
            <Image
              source={{
                uri: "https://www.petsupport.com.br/wp-content/uploads/2022/02/pelo-do-gato-1024x640.jpg",
              }}
              style={styles.image}
            />
            <Text style={styles.imageText}>Lorem ipsum dolor</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
