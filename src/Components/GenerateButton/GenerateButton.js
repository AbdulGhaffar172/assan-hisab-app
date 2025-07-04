// GenerateButton.js
import React from 'react';
import {TouchableOpacity, Text, StyleSheet, Platform} from 'react-native';
import {Colors} from '../../../assets/Colors/colors';

const GenerateButton = ({onPress}) => {
  const buttonStyles = [styles.button];
  if (Platform.OS === 'android') {
    // Add elevation only for Android to create a shadow at the bottom
    buttonStyles.push(styles.androidShadow);
  } else {
    // Add shadow properties only for iOS
    buttonStyles.push(styles.iOSShadow);
  }

  return (
    <TouchableOpacity style={buttonStyles} onPress={onPress}>
      <Text style={styles.buttonText}>Generate</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  androidShadow: {
    elevation: 5, // Add elevation for Android shadow effect
  },
  iOSShadow: {
    shadowColor: 'black',
    shadowOpacity: 0.3,
    shadowRadius: 3,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },
});

export default GenerateButton;
