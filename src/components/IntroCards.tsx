import { View, Image, StyleSheet } from 'react-native';
import React from 'react';

export default function IntroCards() {
  return (
    <View style={styles.introCards}>
      <Image source={require('../../assets/onboarding/role_photo_1-221f96.png')} style={styles.photo} />
      <Image source={require('../../assets/onboarding/role_photo_2-dbb330.png')} style={styles.photo} />
      <Image source={require('../../assets/onboarding/role_photo_3-230050.png')} style={styles.photo} />
    </View>
  );
};

const styles = StyleSheet.create({
    introCards: {
    width: '100%',
    height: 172,
    borderRadius: 16,
    backgroundColor: '#FF9AD7',
    flexDirection: 'row',
    justifyContent: 'center',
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
})