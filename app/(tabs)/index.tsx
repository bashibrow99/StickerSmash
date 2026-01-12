import { Text, View, StyleSheet, Button } from 'react-native'; // 1. Imported the Button component

export default function App() {
  
  // Function that runs when the button is pressed
  const handlePress = () => {
    alert("You pressed the button! 🎉");
  };

  return (
    <View style={styles.container}>
      
      <Text style={styles.titleText}>Hello React Native!</Text>
      <Text style={styles.normalText}>Press the button below.</Text>
      
      {/* A spacer View to create a gap between text and button */}
      <View style={styles.spacer} />

      {/* 2. Placed the Button component here */}
      <Button 
        title="Click Me" 
        onPress={handlePress} // The 'handlePress' function runs when the user taps this
        color="blue" // Button color (Background color on Android, Text color on iOS)
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000', // Sets the background color to Black
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleText: {
    color: 'red',
    fontSize: 30,
    fontWeight: 'bold',
  },
  normalText: {
    color: '#fff',
    fontSize: 18,
    marginTop: 10,
  },
  spacer: {
    height: 20, // Sets the height of the gap between the text and the button
  }
});