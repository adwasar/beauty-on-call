import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Image, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';

const bullets = [
  'Beauty-послуги там, де зручно вам. Легко, швидко, професійно.',
  'Обирайте зручний час та місце: у вас чи у майстра.',
  'Більше не витрачайте час на пошуки майстра чи довге очікування у салоні.',
  'Знайдіть ідеального майстра, що виконає ваше замовлення, або пропонуйте свої послуги та знаходьте нових клієнтів.',
];

export default function App() {
  const [screen, setScreen] = useState<1 | 2 | 3>(1);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setScreen(2);
    }, 1400);

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  if (screen === 1) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.firstScreenContent}>
          <Text style={styles.firstScreenTitle}>beauty on call</Text>
          <Text style={styles.firstScreenSubtitle}>Сервіс бронювання beauty-послуг</Text>
        </View>
        <StatusBar style="light" />
      </SafeAreaView>
    );
  }

  if (screen === 3) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.statusBarMock}>
          <Text style={styles.time}>04:20</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>beauty on call</Text>

          <View style={styles.photosCard}>
            <Image source={require('./assets/onboarding/role_photo_1-221f96.png')} style={styles.photo} />
            <Image source={require('./assets/onboarding/role_photo_2-dbb330.png')} style={styles.photo} />
            <Image source={require('./assets/onboarding/role_photo_3-230050.png')} style={styles.photo} />
          </View>

          <View style={styles.roleTitleBlock}>
            <Text style={styles.roleHeading}>Оберіть свою роль</Text>
            <Text style={styles.roleSubheading}>Ви завжди зможете змінити роль в профілі</Text>
          </View>

          <Pressable style={styles.roleButtonOutlined}>
            <Text style={styles.roleButtonOutlinedText}>Я - майстер</Text>
          </Pressable>
          <Pressable style={styles.roleButtonFilled}>
            <Text style={styles.roleButtonFilledText}>Я - клієнт</Text>
          </Pressable>

          <View style={styles.checkboxRow}>
            <View style={styles.checkbox}>
              <Text style={styles.checkboxMark}>✓</Text>
            </View>
            <Text style={styles.agreementText}>
              Я даю згоду на збір, обробку та зберігання моїх особистих даних відповідно до{' '}
              <Text style={styles.agreementAccent}>політики конфіденційності.</Text>
            </Text>
          </View>

          <View style={styles.checkboxRow}>
            <View style={styles.checkbox}>
              <Text style={styles.checkboxMark}>✓</Text>
            </View>
            <Text style={styles.agreementText}>
              Я погоджуюсь з <Text style={styles.agreementAccent}>умовами використання</Text> та даю згоду на
              отримання рекламних повідомлень та інформаційних розсилок.
            </Text>
          </View>
        </View>

        <StatusBar style="light" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.statusBarMock}>
        <Text style={styles.time}>04:20</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>beauty on call</Text>

        <View style={styles.photosCard}>
          <Image
            source={require('./assets/onboarding/onboarding_photo_1-c.png')}
            style={styles.photo}
          />
          <Image source={require('./assets/onboarding/onboarding_photo_2.png')} style={styles.photo} />
          <Image source={require('./assets/onboarding/onboarding_photo_3.png')} style={styles.photo} />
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

        <Pressable style={styles.button} onPress={() => setScreen(3)}>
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
  firstScreenContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingTop: 64,
    marginTop: -24,
  },
  firstScreenTitle: {
    width: '100%',
    textAlign: 'center',
    textTransform: 'uppercase',
    color: '#FF9AD7',
    fontSize: 36,
    lineHeight: 36,
    fontWeight: '700',
    marginBottom: 16,
  },
  firstScreenSubtitle: {
    width: '100%',
    textAlign: 'center',
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 13,
    lineHeight: 15,
    fontWeight: '400',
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
  roleTitleBlock: {
    width: '100%',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 25,
  },
  roleHeading: {
    color: '#FFFFFF',
    fontSize: 15,
    lineHeight: 15,
    fontWeight: '500',
    marginBottom: 9,
  },
  roleSubheading: {
    color: '#FFFFFF',
    fontSize: 13,
    lineHeight: 15,
    fontWeight: '400',
  },
  roleButtonOutlined: {
    width: '100%',
    height: 48,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#FFFFFF',
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  roleButtonOutlinedText: {
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 16,
    fontWeight: '500',
  },
  roleButtonFilled: {
    width: '100%',
    height: 48,
    borderRadius: 12,
    backgroundColor: '#FF9AD7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 172,
  },
  roleButtonFilledText: {
    color: '#000000',
    fontSize: 14,
    lineHeight: 16,
    fontWeight: '500',
  },
  checkboxRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 16,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    backgroundColor: '#FF9AD7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxMark: {
    color: '#000000',
    fontSize: 14,
    lineHeight: 14,
    fontWeight: '700',
  },
  agreementText: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '400',
  },
  agreementAccent: {
    color: '#FF9AD7',
  },
});
