import {View, Text, StyleSheet, Dimensions} from 'react-native';
import React from 'react';
const {width} = Dimensions.get('window');
const LabelFont = width * 0.05;

const PoweredByLabel = props => {
  return <Text style={[styles.label, props.styles]}>{props.children}</Text>;
};

const styles = StyleSheet.create({
  label: {
    fontSize: LabelFont,
    textAlign: 'center',
    marginVertical: '0.5%',
  },
});

export default PoweredByLabel;
