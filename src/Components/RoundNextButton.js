import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import ArrowForwardIcon from 'react-native-vector-icons/dist/AntDesign';

const RoundNextButton = ({onPress, styles, IconColor}) => {
  return (
    <TouchableOpacity style={[ButtonStyles.Button, styles]} onPress={onPress}>
      <ArrowForwardIcon
        name="right"
        color={IconColor}
        size={30}></ArrowForwardIcon>
    </TouchableOpacity>
  );
};

const ButtonStyles = StyleSheet.create({
  Button: {
    width: 60,
    height: 60,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
});

export default RoundNextButton;
