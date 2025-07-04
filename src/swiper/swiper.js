import React from 'react';
import {StyleSheet, View, ScrollView} from 'react-native';
import Swiper from 'react-native-swiper';

import BankAccount from '../Screens/AddBankAccount/AddBankAccount';
import AddBusiness from '../Screens/Add Business/Add-Business';
import AccountHead from '../Screens/Account-Head/Account-Head';

export default function App({navigation}) {
  return (
    <ScrollView style={styles.container}>
      <Swiper
        style={styles.wrapper}
        showsButtons={false}
        loop={false}
        dot={<View style={styles.dot} />}
        activeDot={<View style={styles.activeDot} />}>
        <AddBusiness />
        <AccountHead />
        <BankAccount />
      </Swiper>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  wrapper: {
    // Optional styles for the Swiper component
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#7b7a8e',
    marginHorizontal: 5,
  },
  activeDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#282366',
    marginHorizontal: 5,
  },
});
