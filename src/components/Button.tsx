import React from 'react';
import { Pressable, Text, StyleSheet, PressableProps, TextStyle, ViewStyle } from 'react-native';

interface ButtonProps extends PressableProps {
  title: string;
  variant?: 'transparent' | 'filled';
  textStyle?: TextStyle;
  buttonStyle?: ViewStyle;
}

const Button: React.FC<ButtonProps> = ({ title, variant = 'filled', textStyle, buttonStyle, ...rest }) => {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.baseButton,
        variant === 'transparent' ? styles.transparentButton : styles.filledButton,
        pressed && styles.pressed,
        buttonStyle,
      ]}
      {...rest}
    >
      <Text
        style={[
          styles.baseText,
          variant === 'transparent' ? styles.transparentText : styles.filledText,
          textStyle,
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  baseButton: {
    width: '100%',
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  transparentButton: {
    backgroundColor: 'transparent',
    borderWidth: 0.5,
    borderColor: '#FFFFFF',
  },
  filledButton: {
    backgroundColor: '#FF9AD7',
  },
  pressed: {
    opacity: 0.75,
  },
  baseText: {
    fontSize: 14,
    lineHeight: 16,
    fontWeight: '500',
  },
  transparentText: {
    color: '#FFFFFF',
  },
  filledText: {
    color: '#000000',
  },
});

export default Button;
