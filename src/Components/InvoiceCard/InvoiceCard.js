import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import CashIcon from 'react-native-vector-icons/dist/Ionicons';
import {Colors} from '../../../assets/Colors/colors';

const InvoiceCard = ({navigation, navigateTo}) => {
  return (
    <TouchableOpacity
      onPress={() => {
        navigation.navigate(navigateTo);
      }}>
      <View style={styles.outerBlueContainer}>
        <View style={styles.contentContainer}>
          <View style={styles.innerContentContainer}>
            <Text style={styles.invoiceText}>Invoice 1</Text>
            <Text style={styles.unpaidText}>Unpaid</Text>
          </View>

          <View style={styles.innerContentContainer}>
            <Text style={styles.nameText}>Muhammad Adnan Tariq</Text>
            <Text style={styles.dateText}>12/12/2023</Text>
          </View>

          <View style={styles.innerContentContainer}>
            <Text>Recieveable</Text>
          </View>

          <View style={styles.innerContentContainerDifferent}>
            <CashIcon
              name="cash"
              color="#262163"
              size={20}
              style={{marginRight: 7}}></CashIcon>
            <Text style={styles.amountText}>Rs. 25,000/-</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  outerBlueContainer: {
    backgroundColor: '#394b8d',
    marginRight: '5%',
    marginLeft: '5%',
    borderRadius: 16,
    marginBottom: 15,
  },
  contentContainer: {
    backgroundColor: 'white',
    marginLeft: '5%',
    paddingLeft: 5,
    borderTopRightRadius: 15,
    borderBottomRightRadius: 15,
  },
  innerContentContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  innerContentContainerDifferent: {
    flexDirection: 'row',
    padding: 10,
    alignSelf: 'flex-end',
  },
  invoiceText: {
    color: Colors.blue,
  },
  unpaidText: {
    backgroundColor: 'red',
    color: Colors.white,
    padding: 3,
    borderRadius: 4,
  },
  nameText: {
    color: Colors.black,
    fontWeight: 'bold',
  },
  dateText: {
    color: Colors.blue,
  },
  amountText: {
    color: 'green',
    fontWeight: 'bold',
  },
});

export default InvoiceCard;
