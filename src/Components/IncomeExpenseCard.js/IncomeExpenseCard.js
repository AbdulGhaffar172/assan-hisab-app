import React from 'react';
import {View, Text, TouchableOpacity, Image, StyleSheet} from 'react-native';
import {Colors} from '../../../assets/Colors/colors';
import Images from '../../../assets/Images/Images';

const Card = ({navigation, navigateTo, params}) => {
  return (
    <TouchableOpacity
      onPress={() => {
        navigation.navigate(navigateTo, params);
      }}>
      <View style={styles.cardContainer}>
        <View style={styles.imageAndTextContainer}>
          <Image
            style={styles.cardImage}
            source={Images.UserImage}
            resizeMode="contain"
          />
          <View style={styles.leftTextContainer}>
            <Text style={styles.voucherText}>Voucher #1</Text>
            <Text style={styles.dateText}>02/01/2023</Text>
            <Text style={styles.nameText}>M Adnan Tariq</Text>
          </View>
        </View>
        <View style={styles.cardRightTextContainer}>
        {params?.amount && (
          <Text style={styles.amountText}>{params.amount}</Text>
        )}
          <Text style={styles.statusText}>Invoiced</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: 'white',
    width: '90%',
    borderRadius: 6,
    alignSelf: 'center',
    flexDirection: 'row',
    paddingVertical: 20,
    paddingHorizontal: 10,
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  imageAndTextContainer: {
    flexDirection: 'row',
  },
  cardImage: {
    height: 75,
    width: 65,
    borderRadius: 10,
    marginRight: '6%',
    borderColor: 'white',
  },
  voucherText: {
    color: Colors.blue,
    fontWeight: 'bold',
  },
  dateText: {
    paddingVertical: 6,
    color:'black',
  },
  nameText: {
    fontSize: 16,
    color: '#434343',
    fontWeight: 'bold',
  },
  cardRightTextContainer: {
    alignItems: 'flex-end',
  },
  amountText: {
    fontSize: 16,
    color: 'green',
    fontWeight: 'bold',
  },
  statusText: {
    color: 'red',
  },
});

export default Card;
