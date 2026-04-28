import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

import Button from '../src/components/Button';
import CardsBlock from '../src/components/CardsBlock';

const introImages = [
  require('../assets/cards-block/4.png'),
  require('../assets/cards-block/5.png'),
  require('../assets/cards-block/6.png'),
];

export default function RoleRoute() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.content}>
        <Text style={styles.title}>beauty on call</Text>

        <CardsBlock images={introImages} />

        <View style={styles.roleTitleBlock}>
          <Text style={styles.roleHeading}>Оберіть свою роль</Text>
          <Text style={styles.roleSubheading}>Ви завжди зможете змінити роль в профілі</Text>
        </View>

        <Button
          title="Я - майстер"
          variant="transparent"
          buttonStyle={styles.buttonSpacer}
          onPress={() => router.push('/register?role=master')}
        />
        <Button title="Я - клієнт" variant="filled" onPress={() => router.push('/register?role=client')} />

        <View style={[styles.checkboxRow, { marginTop: 'auto' }]}>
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
            Я погоджуюсь з <Text style={styles.agreementAccent}>умовами використання</Text> та даю згоду на отримання
            рекламних повідомлень та інформаційних розсилок.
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
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  title: {
    textTransform: 'uppercase',
    fontFamily: 'ComicNeue-Bold',
    color: '#FF9AD7',
    fontSize: 24,
    lineHeight: 24,
    fontWeight: '700',
    marginBottom: 16,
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
  buttonSpacer: {
    marginBottom: 16,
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
