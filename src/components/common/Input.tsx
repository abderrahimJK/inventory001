import React from 'react';
import { TextInput, StyleSheet, TextInputProps } from 'react-native';
import colors from '../../constants/colors';

const Input: React.FC<TextInputProps> = props => {
  return <TextInput style={styles.input} placeholderTextColor={colors.muted} {...props} />;
};

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
});

export default Input;
