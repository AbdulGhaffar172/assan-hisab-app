import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {Colors} from '../../../assets/Colors/colors';

const ClosingBalance = ({date, name, amount}) => {
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Ionicons name="cash" size={45} color={Colors.white} />
      </View>
      <View style={styles.detailsContainer}>
        <Text style={styles.dateText}>{date}</Text>
        <View style={styles.rowContainer}>
          <Text style={styles.nameText}>{name}</Text>
          <Text style={styles.amountText}>{amount}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginBottom: '1%',
    width: '90%',
    alignSelf: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 10,
    marginTop: 15,
    padding: 15,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  imageContainer: {
    backgroundColor: Colors.blue,
    paddingVertical: 16,
    paddingHorizontal: 15,
    borderRadius: 10,
  },
  detailsContainer: {
    flex: 1,
    marginLeft: 10,
  },
  dateText: {
    color: Colors.blue,
    marginBottom: 5,
  },
  rowContainer: {
    flexDirection: 'row',
    width: '65%',
    justifyContent: 'space-between',
  },
  nameText: {
    color: Colors.black,
    fontSize: 16,
    fontWeight: 'bold',
  },
  amountText: {
    color: Colors.black,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ClosingBalance;
