import React from 'react';
import { View, StyleSheet, ViewProps } from 'react-native';
import colors from '../../constants/colors';

const Container: React.FC<ViewProps> = ({ style, children, ...rest }) => {
  return (
    <View style={[styles.container, style]} {...rest}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
});

export default Container;
