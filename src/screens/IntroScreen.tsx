import { StatusBar } from 'expo-status-bar';
import { Image, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Intro'>;

const bullets = [
  'Beauty-послуги там, де зручно вам. Легко, швидко, професійно.',
  'Обирайте зручний час та місце: у вас чи у майстра.',
  'Більше не витрачайте час на пошуки майстра чи довге очікування у салоні.',
  'Знайдіть ідеального майстра, що виконає ваше замовлення, або пропонуйте свої послуги та знаходьте нових клієнтів.',
];

export function IntroScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.statusBarMock}>
        <Text style={styles.time}>04:20</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>beauty on call</Text>

        <View style={styles.photosCard}>
          <Image source={require('../../assets/onboarding/onboarding_photo_1-c.png')} style={styles.photo} />
          <Image source={require('../../assets/onboarding/onboarding_photo_2.png')} style={styles.photo} />
          <Image source={require('../../assets/onboarding/onboarding_photo_3.png')} style={styles.photo} />
        </View>

        <View style={styles.textCard}>
          <Text style={styles.subtitle}>Ваш мобільний помічник у світі краси!</Text>
          {bullets.map((text) => (
            <View key={text} style={styles.bulletRow}>
              <View style={styles.bulletOuter}>
                <View style={styles.bulletInner} />
              </View>
              <Text style={styles.bulletText}>{text}</Text>
            </View>
          ))}
        </View>

        <Pressable style={styles.button} onPress={() => navigation.navigate('Role')}>
          <Text style={styles.buttonText}>Продовжити</Text>
        </Pressable>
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
  statusBarMock: {
    height: 44,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  time: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: -0.3,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  title: {
    textTransform: 'uppercase',
    color: '#FF9AD7',
    fontSize: 24,
    lineHeight: 24,
    fontWeight: '700',
    marginBottom: 16,
  },
  photosCard: {
    width: '100%',
    height: 172,
    borderRadius: 16,
    backgroundColor: '#FF9AD7',
    flexDirection: 'row',
    paddingHorizontal: 11,
    alignItems: 'center',
    gap: 4,
    marginBottom: 16,
  },
  photo: {
    width: 104,
    height: 124,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  textCard: {
    width: '100%',
    minHeight: 276,
    borderRadius: 16,
    backgroundColor: '#171717',
    paddingTop: 16,
    paddingHorizontal: 12,
    marginBottom: 32,
  },
  subtitle: {
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 16,
    fontWeight: '500',
    marginBottom: 16,
  },
  bulletRow: {
    flexDirection: 'row',
    marginBottom: 16,
    alignItems: 'flex-start',
    gap: 12,
  },
  bulletOuter: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bulletInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
  },
  bulletText: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 18,
  },
  button: {
    width: '100%',
    height: 48,
    borderRadius: 12,
    backgroundColor: '#FF9AD7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#000000',
    fontSize: 14,
    lineHeight: 16,
    fontWeight: '600',
  },
});
