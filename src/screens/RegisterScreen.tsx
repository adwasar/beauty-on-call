import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Register'>;

export function RegisterScreen({ navigation, route }: Props) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.statusBarMock}>
        <Text style={styles.time}>04:20</Text>
      </View>

      <View style={styles.registerHeader}>
        <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>{'<'}</Text>
        </Pressable>
        <Text style={styles.registerTitle}>Реєстрація</Text>
        <View style={styles.backButtonPlaceholder} />
      </View>

      <View style={styles.registerContent}>
        <Text style={styles.registerDescription}>
          Будь ласка, введіть своє ім'я та номер телефону, щоб продовжити
        </Text>

        <View style={styles.inputContainer}>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Ваше ім'я"
            placeholderTextColor="rgba(255, 255, 255, 0.8)"
            style={styles.inputText}
          />
          <Text style={styles.inputIcon}>U</Text>
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            value={phone}
            onChangeText={setPhone}
            placeholder="+38 (0XX) XXX XX XX"
            placeholderTextColor="rgba(255, 255, 255, 0.8)"
            style={styles.inputText}
            keyboardType="phone-pad"
          />
          <Text style={styles.inputIcon}>P</Text>
        </View>

        <Pressable style={styles.mainButton}>
          <Text style={styles.mainButtonText}>Отримати код підтвердження</Text>
        </Pressable>

        <Text style={styles.orText}>Або через e-mail</Text>

        <Pressable style={styles.authButtonOutlined}>
          <Text style={styles.authButtonText}>Продовжити за допомогою Apple</Text>
        </Pressable>

        <Pressable style={styles.authButtonOutlined}>
          <Text style={styles.authButtonText}>Продовжити за допомогою Google</Text>
        </Pressable>

        <Text style={styles.roleHint}>Обрана роль: {route.params.role === 'client' ? 'клієнт' : 'майстер'}</Text>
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
  registerHeader: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  backButton: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 20,
    lineHeight: 20,
    fontWeight: '500',
  },
  backButtonPlaceholder: {
    width: 24,
    height: 24,
  },
  registerTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    lineHeight: 17,
    fontWeight: '500',
  },
  registerContent: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  registerDescription: {
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 18,
    marginBottom: 16,
  },
  inputContainer: {
    width: '100%',
    height: 48,
    borderRadius: 16,
    backgroundColor: '#222222',
    borderWidth: 0.5,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    marginBottom: 16,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  inputText: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 16,
    padding: 0,
  },
  inputIcon: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 13,
    lineHeight: 16,
    fontWeight: '600',
    width: 20,
    textAlign: 'center',
  },
  mainButton: {
    width: '100%',
    height: 48,
    borderRadius: 12,
    backgroundColor: '#FF9AD7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mainButtonText: {
    color: '#000000',
    fontSize: 14,
    lineHeight: 16,
    fontWeight: '500',
  },
  orText: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 13,
    lineHeight: 15,
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 25,
  },
  authButtonOutlined: {
    width: '100%',
    height: 48,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  authButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 16,
    fontWeight: '400',
  },
  roleHint: {
    marginTop: 8,
    color: '#FF9AD7',
    fontSize: 12,
    lineHeight: 14,
  },
});
