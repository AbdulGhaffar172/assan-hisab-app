import React from 'react';
import {View, TextInput, StyleSheet} from 'react-native';

import {Colors} from '../../../assets/Colors/colors';

const InputField = ({style, value,onChangeText, ...props}) => {
  return (
    <View style={[styles.inputContainer, style]}>
      <View style={styles.inputGroup}>
        <TextInput
          {...props}
          value={value}
          onChangeText={onChangeText}
          cursorColor={Colors.white}
          placeholderTextColor={Colors.white}
          style={[styles.inputText, props.inputStyle]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    alignSelf: 'center',
    width: '70%',
    marginBottom: 18,
  },

  inputGroup: {
    flexDirection: 'row',
    paddingLeft: '3%',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },

  inputText: {
    color: Colors.white,
  },
});

export default InputField;
