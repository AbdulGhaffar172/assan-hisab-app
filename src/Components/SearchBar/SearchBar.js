import React from 'react';
import {View, TextInput, TouchableOpacity, StyleSheet} from 'react-native';
import SearchIcon from 'react-native-vector-icons/dist/FontAwesome';
import FilterIcon from 'react-native-vector-icons/dist/FontAwesome';

const SearchBar = ({handleSearch, handleFilter}) => {
  return (
    <View style={styles.searchContainer}>
      <View style={styles.searchInputAndIcon}>
        <TextInput style={styles.input} placeholder="Search" placeholderTextColor="#000" />
        <TouchableOpacity
          style={styles.filterIconContainer}
          onPress={handleSearch}>
          <SearchIcon
            style={styles.SearchIconStyles}
            name="search"
            size={23}
            color="#000"
          />
        </TouchableOpacity>
      </View>
      <TouchableOpacity
        style={styles.filterIconContainer}
        onPress={handleFilter}>
        <FilterIcon name="filter" size={30} color="#000" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  searchContainer: {
    width: '90%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: '12%',
    paddingBottom: 20,
  },
  searchInputAndIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 25,
    width: '90%',
    justifyContent: 'space-between',
    alignSelf: 'center',
  },
  input: {
    paddingLeft: 15,
    width: '80%'
  },
  filterIconContainer: {
    paddingLeft: '3%',
    borderLeftColor: '#e2e2e2',
  },

  SearchIconStyles: {
    paddingRight: '4%',
    borderLeftWidth: 1.5,
    paddingLeft: '4%',
    borderLeftColor: '#e2e2e2',
  },
});

export default SearchBar;
