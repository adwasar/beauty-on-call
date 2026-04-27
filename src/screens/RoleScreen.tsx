import { StatusBar } from 'expo-status-bar';
import { Image, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Role'>;

export function RoleScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.statusBarMock}>
        <Text style={styles.time}>04:20</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>beauty on call</Text>

        <View style={styles.photosCard}>
          <Image source={require('../../assets/onboarding/role_photo_1-221f96.png')} style={styles.photo} />
          <Image source={require('../../assets/onboarding/role_photo_2-dbb330.png')} style={styles.photo} />
          <Image source={require('../../assets/onboarding/role_photo_3-230050.png')} style={styles.photo} />
        </View>

        <View style={styles.roleTitleBlock}>
          <Text style={styles.roleHeading}>Оберіть свою роль</Text>
          <Text style={styles.roleSubheading}>Ви завжди зможете змінити роль в профілі</Text>
        </View>

        <Pressable style={styles.roleButtonOutlined} onPress={() => navigation.navigate('Register', { role: 'master' })}>
          <Text style={styles.roleButtonOutlinedText}>Я - майстер</Text>
        </Pressable>

        <Pressable style={styles.roleButtonFilled} onPress={() => navigation.navigate('Register', { role: 'client' })}>
          <Text style={styles.roleButtonFilledText}>Я - клієнт</Text>
        </Pressable>

        <View style={styles.checkboxRow}>
          <View style={styles.checkbox}>
            <Text style={styles.checkboxMark}>x</Text>
          </View>
          <Text style={styles.agreementText}>
            Я даю згоду на збір, обробку та зберігання моїх особистих даних відповідно до{' '}
            <Text style={styles.agreementAccent}>політики конфіденційності.</Text>
          </Text>
        </View>

        <View style={styles.checkboxRow}>
          <View style={styles.checkbox}>
            <Text style={styles.checkboxMark}>x</Text>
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
    fontSize: 12,
    lineHeight: 12,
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
