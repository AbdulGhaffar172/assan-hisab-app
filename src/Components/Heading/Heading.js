import React from 'react';
import {Text, StyleSheet} from 'react-native';

const HeadingText = ({children, style}) => {
  return <Text style={[style, styles.heading]}>{children}</Text>;
};

const styles = StyleSheet.create({
  heading: {
    fontSize: 30,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
  },
});

export default HeadingText;
