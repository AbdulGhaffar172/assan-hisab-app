import {View, Text, StyleSheet, Dimensions} from 'react-native';
import React from 'react';
const {height, width} = Dimensions.get('window');
const HeadingfontSize = width * 0.09;

const OnBoardingHeadings = props => {
  return <Text style={[styles.Heading, props.styles]}>{props.children}</Text>;
};

const styles = StyleSheet.create({
  Heading: {
    fontSize: HeadingfontSize,
    textAlign: 'center',
    fontWeight: 'bold',
    color: 'white',
  },
});

export default OnBoardingHeadings;
