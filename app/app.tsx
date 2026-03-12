import { useFonts, PlayfairDisplay_400Regular } from '@expo-google-fonts/playfair-display';
import { Text } from 'react-native';

export default function App() {
  const [fontsLoaded] = useFonts({
    PlayfairDisplay_400Regular,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <Text style={{ fontFamily: 'PlayfairDisplay_400Regular', fontSize: 24 }}>
      Hello Renee ✨
    </Text>
  );
}