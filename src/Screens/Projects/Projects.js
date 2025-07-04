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
import EditIcon from 'react-native-vector-icons/dist/FontAwesome';
import PlusIcon from 'react-native-vector-icons/dist/Entypo';

const Projects = ({navigation}) => {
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
          title="Projects"
          onBackPress={() => {
            navigation.goBack();
          }}
        />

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

        {/* ================ Card =========== */}
        <View style={styles.ProjectCardContainer}>
          <View
            style={[
              styles.Title,
              {flexDirection: 'row', justifyContent: 'space-between'},
            ]}>
            <Text style={styles.TitleText}>Friends IT Solutions</Text>
            <TouchableOpacity>
              <EditIcon name="edit" size={23} color={Colors.blue}></EditIcon>
            </TouchableOpacity>
          </View>
          <Text>Friends It Solutions</Text>
        </View>
      </ScrollView>

      {/* ============ PLUS ICON ============== */}
      <View style={styles.PlusContainer}>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate('AddProject');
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

  ProjectCardContainer: {
    width: '90%',
    alignSelf: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderRadius: 10,
    paddingVertical: 20,
    paddingHorizontal: 15,
    marginBottom: '2%',

    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },

  TitleText: {
    color: Colors.blue,
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 5,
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

export default Projects;
