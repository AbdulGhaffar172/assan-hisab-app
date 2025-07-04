import React from 'react';
import {
  View,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Dimensions,
} from 'react-native';
import SearchIcon from 'react-native-vector-icons/dist/FontAwesome';
const {height, width} = Dimensions.get('window');

const ModalDropdown = props => {
  return (
    <View style={styles.SearchBoxcontainer}>
      <TextInput placeholder="Search" placeholderTextColor={'black'} style={{width:'80%', color:'black'}}/>
      <TouchableOpacity>
        <SearchIcon name="search" size={20} color="black"></SearchIcon>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  SearchBoxcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    backgroundColor: '#f1f1f1',
    borderRadius: 8,
    marginTop: '5%',
    opacity: 0.7,
    width: '90%',
  },
});

export default ModalDropdown;
