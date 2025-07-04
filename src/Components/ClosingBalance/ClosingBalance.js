import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import CashIcon from 'react-native-vector-icons/dist/Ionicons';
import {Colors} from '../../../assets/Colors/colors';

const ClosingBalance = () => {
  return (
    <View style={styles.closingBalanceContainer}>
      <View style={styles.imageContainer}>
        <CashIcon name="cash" size={45} color={Colors.white} />
      </View>
      <View style={styles.detailsContainer}>
        <Text style={styles.titleText}>Cash</Text>
        <Text style={styles.titleText}>Rs 10,000/-</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  closingBalanceContainer: {
    flexDirection: 'row',
    width: '90%',
    alignSelf: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 10,
    marginTop: '4%',
    zIndex: 1,

    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  imageContainer: {
    backgroundColor: Colors.blue,
    paddingVertical: 20,
    paddingHorizontal: 15,
    marginRight: 12,
    borderRadius: 10,
  },
  detailsContainer: {
    flex: 1,
  },
  titleText: {
    color: Colors.blue,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default ClosingBalance;
