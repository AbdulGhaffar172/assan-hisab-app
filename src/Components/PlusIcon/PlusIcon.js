import React from 'react';
import {View, TouchableOpacity, StyleSheet} from 'react-native';
import PlusIcon from 'react-native-vector-icons/dist/Entypo';
import {Colors} from '../../../assets/Colors/colors';

const PlusButton = ({navigation, navigateTo}) => {
  return (
    <View style={styles.plusContainer}>
      <TouchableOpacity
        onPress={() => {
          navigation.navigate(navigateTo);
        }}>
        <PlusIcon name="plus" size={35} color="white" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  plusContainer: {
    position: 'absolute',
    bottom: '17%',
    right: 20,
    backgroundColor: Colors.blue,
    borderRadius: 28,
    padding: 8,
  },
});

export default PlusButton;
