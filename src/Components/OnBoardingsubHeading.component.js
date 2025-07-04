import {View, Text, StyleSheet, Dimensions} from 'react-native';
import React from 'react';
const {height, width} = Dimensions.get('window');
import {Colors} from '../../assets/Colors/colors';
const SubHeadingfontSize = width * 0.046;

const OnBoardingText = props => {
  return (
    <Text style={[styles.SubHeading, props.styles]}>{props.children}</Text>
  );
};

const styles = StyleSheet.create({
  SubHeading: {
    fontSize: SubHeadingfontSize,
    textAlign: 'center',
    color: Colors.white,
  },
});

export default OnBoardingText;
