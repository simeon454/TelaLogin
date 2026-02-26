import { Text, View, StyleSheet,  Image} from "react-native";

export default function App() {    
  return (
    <View style={styles.container}>
 
      <Image
        style={styles.foto}
        source={{ uri: 'https://avatars.githubusercontent.com/u/105328?v=4' }}
      />
      <Text style={styles.text}>Simon</Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  text: {
    borderWidth: 1,
    borderColor: "blue",
    borderRadius: 10,
  },
  foto: {
    width: 200,
    height: 200,
    resizeMode: "contain",
},
});