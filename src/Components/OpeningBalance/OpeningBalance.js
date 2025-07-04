import React, {useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import ShowIcon from 'react-native-vector-icons/dist/Entypo';
import {Colors} from '../../../assets/Colors/colors';

const OpeningBalance = () => {
  const [showHide, setShowHide] = useState(false);

  return (
    <View style={styles.openingBalanceContainer}>
      <View style={styles.headingContainer}>
        <Text style={styles.headingText}>Opening Balance</Text>
        <TouchableOpacity onPress={() => setShowHide(!showHide)}>
          {showHide ? (
            <ShowIcon name="eye" size={25} color={Colors.black} />
          ) : (
            <ShowIcon name="eye-with-line" size={25} color={Colors.black} />
          )}
        </TouchableOpacity>
      </View>
      {showHide ? (
        <Text style={styles.subHeading}>Rs 20,000/-</Text>
      ) : (
        <Text style={styles.subHeading}>**********</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  openingBalanceContainer: {
    width: '90%',
    marginTop: '4%',
    backgroundColor: Colors.white,
    borderRadius: 8,
    alignSelf: 'center',
    paddingVertical: 20,
    justifyContent: 'center',

    shadowColor: 'black',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  headingContainer: {
    width: '90%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignSelf: 'center',
  },
  headingText: {
    fontSize: 19,
    fontWeight: 'bold',
    color: Colors.black,
  },
  subHeading: {
    marginTop: '2%',
    marginLeft: '5%',
    fontSize: 18,
    color: Colors.black,
  },
});

export default OpeningBalance;
