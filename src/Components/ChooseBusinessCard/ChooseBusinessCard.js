import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import ShowIcon from 'react-native-vector-icons/dist/Entypo';
import {Colors} from '../../../assets/Colors/colors';

const BusinessCard = () => {
  return (
    <View style={styles.card}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}>
        <Text style={styles.headingText}>Friends It Solutions</Text>
        <TouchableOpacity>
          <ShowIcon name="eye" size={25} color={'#262163'}></ShowIcon>
        </TouchableOpacity>
      </View>
      <Text style={{marginTop: '1%'}}>FIS - IT Company</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '90%',
    marginLeft: '5%',
    borderRadius: 6,
    padding: 18,
    backgroundColor: Colors.white,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  businessTitleContainer: {
    flexDirection: 'row',
    marginRight: 10,
  },
  headingText: {
    fontSize: 19,
    fontWeight: 'bold',
    color: Colors.black,
  },

  subHeading: {
    marginTop: '1%',
    fontSize: 16,
    color: Colors.black,
  },
});

export default BusinessCard;
