import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export function SplashScreen({ navigation }: Props) {
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      navigation.replace('Intro');
    }, 1400);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [navigation]);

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
