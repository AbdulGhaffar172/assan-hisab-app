import React from 'react';
import {TouchableOpacity, Text, StyleSheet, View} from 'react-native';
import DropDownIcon from 'react-native-vector-icons/AntDesign';
import {Colors} from '../../../assets/Colors/colors';

const Dropdown = ({onPress, text}) => {
  const isPlaceholder = text === 'Customer' || text === 'Account Head' || text === 'Payment Method';

  return (
    <TouchableOpacity style={styles.CustomerBar} onPress={onPress}>
      <Text style={[styles.CatagoryTitle, isPlaceholder && styles.Placeholder]}>
        {text}
      </Text>
      <DropDownIcon name="caretdown" size={18} color="#2b2b2b" />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  dropdownText: {
    fontWeight: '400',
    fontSize: 16,
    marginLeft: 8,
    // color: 'black',
  },
  CatagoryTitle: {
      color:'black'
  },
  CustomerBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,

    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
});

export default Dropdown;
