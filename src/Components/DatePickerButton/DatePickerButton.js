import React from 'react';
import {TouchableOpacity, Text, StyleSheet, View} from 'react-native';
import CalanderIcon from 'react-native-vector-icons/dist/FontAwesome5';
import {Colors} from '../../../assets/Colors/colors';

const DatePickerButton = ({label, onPress}) => {
  return (
    <View style={styles.Container}>
      <Text style={styles.dateLabel}>{label}:</Text>
      <TouchableOpacity style={styles.datePicker} onPress={onPress}>
        <CalanderIcon name="calendar-alt" size={30} color="#262163" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    justifyContent: 'space-between',
    width: '48%',
    padding: 15,
    marginRight: 13,
    marginBottom: 15,
    borderRadius: 10,
    elevation: 5,
  },

  dateLabel: {
    fontWeight: '400',
    fontSize: 16,
    marginRight: 5,
    color: 'black',
  },

  customerBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // width: '60%',
    marginRight: 12,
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

export default DatePickerButton;
