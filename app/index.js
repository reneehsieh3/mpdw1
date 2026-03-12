import { StyleSheet, Text, View } from "react-native";
import { useFonts, PlayfairDisplay_400Regular } from "@expo-google-fonts/playfair-display";

export default function Page() {
  const [fontsLoaded] = useFonts({
    PlayfairDisplay_400Regular,
    'ChenYuluoyan': require('../assets/fonts/ChenYuluoyan.ttf'),
  });

  if (!fontsLoaded) {
    return null;
  }
  return (
    <View style={styles.container}>
      <View style={styles.main}>
        <View style={styles.titleblock}>
          <Text style={styles.titleText}>Bonjour,</Text> 
          <Text style={styles.titleText}>le monde! </Text>
        </View>
        <View style={styles.subtitleblock}>
          <Text style={styles.studentid}>111212001 </Text>
          <Text style={styles.name}>謝淇芮</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    padding: 24,
  },
  main: {
    flex: 1,
    justifyContent: "center",
    maxWidth: 960,
    marginHorizontal: "auto",
  },
  titleblock: {
    marginBottom: 24,
    marginTop: 24,
  },

  titleText: {
    fontSize: 64,
    fontWeight: "bold",
    fontFamily: 'Playfair Display',

  },
  subtitleblock: {
    display: 'inline',
  },
  studentid: {
    fontSize: 28,
    color: "#38434D",
    fontFamily: 'Playfair Display',
  },
  name: {
    fontSize: 20,
    color: "#38434D",
    fontFamily: "ChenYuluoyan",
  },
});
