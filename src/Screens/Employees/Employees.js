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
  Image,
} from 'react-native';
import GradientHeader from '../../Components/Header/Header';
import {Colors} from '../../../assets/Colors/colors';
import SearchIcon from 'react-native-vector-icons/dist/FontAwesome';
import FilterIcon from 'react-native-vector-icons/dist/FontAwesome';
import Images from '../../../assets/Images/Images';
import PlusIcon from 'react-native-vector-icons/dist/Entypo';

const AddEmployees = ({navigation}) => {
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
          title="Employees"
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

        {/* ===================== Card =================== */}

        <TouchableOpacity onPress={() => {}}>
          <View style={styles.CardContainer}>
            <View style={styles.ImageAndTextContainer}>
              <Image
                style={styles.CardImage}
                source={Images.Vendor}
                resizeMode="cover"
              />
            </View>
            <View style={{alignSelf: 'center'}}>
              <View
                style={{
                  flexDirection: 'row',
                  alignSelf: 'center',
                  justifyContent: 'space-between',
                }}>
                <Text style={{fontWeight: 'bold', fontSize: 17}}>
                  Mr. Employee
                </Text>
                <Text style={{marginLeft: 50, marginBottom: 10}}>
                  03125684795
                </Text>
              </View>
              <Text>employee@gmail.com</Text>
            </View>
          </View>
        </TouchableOpacity>

        {/* ============================================= */}
      </ScrollView>

      {/* ============ PLUS ICON ============== */}
      <View style={styles.PlusContainer}>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate('AddEmployees');
          }}>
          <PlusIcon name="plus" size={35} color="white"></PlusIcon>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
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

  CardContainer: {
    backgroundColor: 'white',
    width: '90%',
    borderRadius: 6,
    alignSelf: 'center',
    flexDirection: 'row',
    paddingVertical: 20,
    paddingHorizontal: 10,
  },

  ImageAndTextContainer: {
    flexDirection: 'row',
  },

  CardImage: {
    height: 75,
    width: 65,
    borderRadius: 10,
    marginRight: '6%',
    borderColor: 'white',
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

export default AddEmployees;
