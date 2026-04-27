import { StatusBar } from 'expo-status-bar';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';
import { register as registerUser, UserRole } from '../src/api/auth';

export default function RegisterRoute() {
  const router = useRouter();
  const { role } = useLocalSearchParams<{ role?: string }>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorText, setErrorText] = useState('');
  const [successText, setSuccessText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedRoleValue: UserRole = role === 'master' ? 'master' : 'client';
  const selectedRoleLabel = selectedRoleValue === 'master' ? 'майстер' : 'клієнт';

  async function onRegisterPress(): Promise<void> {
    setErrorText('');
    setSuccessText('');

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail || !password) {
      setErrorText('Введіть e-mail та пароль.');
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await registerUser({
        email: normalizedEmail,
        password,
        role: selectedRoleValue,
      });

      setSuccessText(`Готово! Ви зареєстровані як ${result.user.email}.`);
      setPassword('');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Не вдалося зареєструватися.';
      setErrorText(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.registerHeader}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>{'<'}</Text>
        </Pressable>
        <Text style={styles.registerTitle}>Реєстрація</Text>
        <View style={styles.backButtonPlaceholder} />
      </View>

      <View style={styles.registerContent}>
        <Text style={styles.registerDescription}>Введіть e-mail та пароль, щоб створити акаунт</Text>

        <View style={styles.inputContainer}>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="your@email.com"
            placeholderTextColor="rgba(255, 255, 255, 0.8)"
            style={styles.inputText}
            autoCapitalize="none"
            keyboardType="email-address"
          />
          <Text style={styles.inputIcon}>@</Text>
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Пароль (мін. 6 символів)"
            placeholderTextColor="rgba(255, 255, 255, 0.8)"
            style={styles.inputText}
            secureTextEntry
          />
          <Text style={styles.inputIcon}>*</Text>
        </View>

        {errorText ? <Text style={styles.errorText}>{errorText}</Text> : null}
        {successText ? <Text style={styles.successText}>{successText}</Text> : null}

        <Pressable style={[styles.mainButton, isSubmitting && styles.mainButtonDisabled]} onPress={onRegisterPress}>
          <Text style={styles.mainButtonText}>{isSubmitting ? 'Зачекайте...' : 'Зареєструватися'}</Text>
        </Pressable>

        <Text style={styles.orText}>Або через соціальні сервіси</Text>

        <Pressable style={styles.authButtonOutlined}>
          <Text style={styles.authButtonText}>Продовжити за допомогою Apple</Text>
        </Pressable>

        <Pressable style={styles.authButtonOutlined}>
          <Text style={styles.authButtonText}>Продовжити за допомогою Google</Text>
        </Pressable>

        <Text style={styles.roleHint}>Обрана роль: {selectedRoleLabel}</Text>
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
  mainButtonDisabled: {
    opacity: 0.7,
  },
  mainButtonText: {
    color: '#000000',
    fontSize: 14,
    lineHeight: 16,
    fontWeight: '500',
  },
  errorText: {
    color: '#FF6B6B',
    fontSize: 12,
    lineHeight: 16,
    marginBottom: 12,
  },
  successText: {
    color: '#8BFFAF',
    fontSize: 12,
    lineHeight: 16,
    marginBottom: 12,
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
