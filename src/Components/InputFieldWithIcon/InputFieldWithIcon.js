// InputField.js
import React from 'react';
import {View, TextInput, StyleSheet} from 'react-native';

import {Colors} from '../../../assets/Colors/colors';

const InputField = ({
  Icon,
  iconName,
  placeholder,
  secureTextEntry,
  IconSize,
  keyboardType,
  value,
  onChangeText,
  ...rest
}) => {
  return (
    <View style={styles.inputGroup}>
      <Icon
        name={iconName}
        color={Colors.white}
        size={IconSize}
        style={styles.icons}
      />
      <TextInput
        placeholder={placeholder}
        style={styles.input}
        placeholderTextColor={Colors.white}
        secureTextEntry={secureTextEntry}
        cursorColor={Colors.white}
        keyboardType={keyboardType}
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  inputGroup: {
    flexDirection: 'row',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    marginBottom: 15,
  },
  icons: {
    backgroundColor: Colors.black,
    padding: 12,
  },
  input: {
    flex: 1,
    color: Colors.white,
    paddingLeft: 8,
  },
});

export default InputField;
