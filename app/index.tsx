import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { router } from 'expo-router';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function SplashRoute() {
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      router.replace('/intro');
    }, 1400);

    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.content}>
        <Text style={styles.title}>beauty on call</Text>
        <Text style={styles.subtitle}>Сервіс бронювання beauty-послуг</Text>
      </View>
      <StatusBar style="light" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#000000',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingTop: 64,
    marginTop: -24,
  },
  title: {
    width: '100%',
    fontFamily: 'ComicNeue-Bold',
    textAlign: 'center',
    textTransform: 'uppercase',
    color: '#FF9AD7',
    fontSize: 36,
    lineHeight: 36,
    fontWeight: '700',
    marginBottom: 16,
  },
  subtitle: {
    width: '100%',
    textAlign: 'center',
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 13,
    lineHeight: 15,
    fontWeight: '400',
  },
});
