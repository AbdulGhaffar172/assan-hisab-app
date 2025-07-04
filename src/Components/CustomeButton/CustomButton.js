import React from 'react';
import {TouchableOpacity, Text, StyleSheet, Dimensions} from 'react-native';
import {Colors} from '../../../assets/Colors/colors';

const {width} = Dimensions.get('window');

const Button = ({title, onPress, customStyles}) => {
  return (
    <TouchableOpacity
      style={[styles.button, customStyles]}
      onPress={onPress}
      activeOpacity={0.8}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '5%',

    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  buttonText: {
    fontSize: width * 0.043,
    fontWeight: 'bold',
    color: Colors.white,
    textAlign: 'center',
  },
});

export default Button;
