import { Stack } from 'expo-router';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    'ComicNeue-Regular': require('../assets/fonts/ComicNeue-Regular.ttf'),
    'ComicNeue-Bold': require('../assets/fonts/ComicNeue-Bold.ttf'),
    'ComicNeue-Italic': require('../assets/fonts/ComicNeue-Italic.ttf'),
    'ComicNeue-BoldItalic': require('../assets/fonts/ComicNeue-BoldItalic.ttf'),
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
