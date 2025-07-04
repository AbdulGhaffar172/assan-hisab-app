import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {Colors} from '../../../assets/Colors/colors';

const DropDownList = ({listItem}) => {
  return (
    <View>
      <TouchableOpacity>
        <Text style={styles.ListItem}>{listItem}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  ListItem: {
    paddingHorizontal: '5%',
    paddingVertical: '4%',
    borderBottomWidth: 1,
    marginTop: '2%',
    borderBottomColor: '#dbdbdb',
    color:'black'
  },
});

export default DropDownList;
