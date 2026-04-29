import { View, Image, StyleSheet, ImageSourcePropType } from 'react-native';
import React from 'react';

interface CardsBlockProps {
  images: ImageSourcePropType[];
}

export default function CardsBlock({ images }: CardsBlockProps) {
  return (
    <View style={styles.cardsBlock}>
      {images.map((source, index) => (
        <Image key={index} source={source} style={styles.photo} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
    cardsBlock: {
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