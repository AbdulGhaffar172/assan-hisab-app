import React from 'react';
import {TextInput, StyleSheet} from 'react-native';
import {Colors} from '../../../assets/Colors/colors';

const InputField = props => {
  const {placeholder, extraStyles, value, onChangeText, ...otherProps} = props;

  return (
    <TextInput
      style={[styles.inputField, extraStyles]}
      placeholder={placeholder}
      placeholderTextColor={Colors.darkGray}
      value={value}
      onChangeText={onChangeText}
      {...otherProps}
    />
  );
};

const styles = StyleSheet.create({
  inputField: {
    padding: 12,
    backgroundColor: Colors.white,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
});

export default InputField;
