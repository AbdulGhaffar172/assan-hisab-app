// TransactionDetails.js
import React, {useState} from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from 'react-native';
import GradientHeader from '../../Components/Header/Header';
import {Colors} from '../../../assets/Colors/colors';
import SearchIcon from 'react-native-vector-icons/dist/FontAwesome';
import FilterIcon from 'react-native-vector-icons/dist/FontAwesome';
import PlusIcon from 'react-native-vector-icons/dist/Entypo';

const AccountHead = ({navigation}) => {
  const handleSearch = () => {
    // Perform search logic here
  };

  const handleFilter = () => {
    // Perform filter logic here
  };

  return (
    <SafeAreaView style={{flex: 1}}>
      <ScrollView>
        {/* Reuse GradientHeader component */}
        <GradientHeader
          title="AccountHead"
          onBackPress={() => {
            navigation.goBack();
          }}
        />

        {/* ================= Search bar and filter Icon ============== */}
        <View style={styles.SearchContainer}>
          <View style={styles.SearchInputAndIcon}>
            <TextInput
              style={styles.input}
              placeholder="Search"
              onChangeText={handleSearch}
            />
            <TouchableOpacity
              style={{
                marginRight: '5%',
                borderLeftWidth: 1.5,
                paddingLeft: '3%',
                borderLeftColor: '#e2e2e2',
              }}
              onPress={handleFilter}>
              <SearchIcon name="search" size={23} color="#000" />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={{marginLeft: '3%'}} onPress={handleSearch}>
            <FilterIcon name="filter" size={30} color="#000" />
          </TouchableOpacity>
        </View>

        <View style={styles.OuterContainer}>
          <View style={styles.InnerContainer}>
            <Text style={styles.Heading}>Client's Payment</Text>
            <Text>Income</Text>
          </View>
        </View>
      </ScrollView>

      {/* ============ PLUS ICON ============== */}
      <View style={styles.PlusContainer}>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate('AddAccountHead');
          }}>
          <PlusIcon name="plus" size={35} color="white"></PlusIcon>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  mainContentContainer: {
    marginTop: '50%',
    alignSelf: 'center',
  },
  text: {
    fontSize: 18,
    color: Colors.black,
  },
  SearchContainer: {
    width: '90%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: '7%',
    paddingBottom: 20,
  },

  SearchInputAndIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 25,
    width: '90%',
    justifyContent: 'space-between',
    alignSelf: 'center',
    paddingLeft: 15,
  },

  InnerContainer: {
    width: '95%',
    alignSelf: 'flex-end',
    backgroundColor: 'white',
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 15,
  },

  OuterContainer: {
    backgroundColor: 'green',
    width: '86%',
    alignSelf: 'center',
    borderRadius: 10,
  },

  Heading: {
    fontWeight: 'bold',
    color: 'blue',
    fontSize: 17,
    marginBottom: 10,
  },

  PlusContainer: {
    position: 'absolute',
    bottom: '5%',
    right: '10%',
    backgroundColor: Colors.blue,
    borderRadius: 28,
    padding: 8,
  },
});

export default AccountHead;
