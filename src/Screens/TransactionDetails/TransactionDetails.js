import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
} from 'react-native';
import {React, useState, useRef} from 'react';
import BackArrowIcon from 'react-native-vector-icons/dist/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import {Colors} from '../../../assets/Colors/colors';
import Images from '../../../assets/Images/Images';
import EditIcon from 'react-native-vector-icons/dist/FontAwesome5';
import PrintIcon from 'react-native-vector-icons/dist/AntDesign';
import ShareIcon from 'react-native-vector-icons/dist/Fontisto';
import DownloadIcon from 'react-native-vector-icons/dist/FontAwesome';

const TransactionDetails = ({navigation}) => {
  
  return (
    <SafeAreaView>
      <View style={styles.HeaderContainer}>
        <TouchableOpacity
          onPress={() => {
            navigation.goBack();
          }}>
          <BackArrowIcon
            style={{marginLeft: '20%'}}
            name="arrow-back"
            size={30}
            color={Colors.white}></BackArrowIcon>
        </TouchableOpacity>
        <Text style={styles.ScreenTitle}>Transaction details</Text>
      </View>

      {/* ====== Background Radious of Header goes here ======== */}
      <LinearGradient
        colors={[Colors.HeaderDark, Colors.HeaderLight]}
        style={{
          position: 'absolute',
          width: '100%',
          height: 100,
          marginTop: 0,
          zIndex: -1,
        }}></LinearGradient>

      <View style={styles.PaymentHeadings}>
        <Text style={{color: '#850707', fontWeight: 'bold', fontSize: 16}}>
          FIS - 23012023-01
        </Text>
        <Text
          style={{
            color: '#07570a',
            fontWeight: 'bold',
            fontSize: 24,
            marginVertical: 4,
          }}>
          Rs. 35,000/-
        </Text>
      </View>

      <View style={styles.DetailsContainer}>
        {/* ======= CUSTOMER NAME ========= */}
        <View style={styles.DetailsInnerContainer}>
          <Text style={styles.Headings}>Customer Name</Text>
          <Text style={{color:'black'}}>Mohammad Adnan Tariq</Text>
        </View>

        {/* ========== ACCOUNT HEAD ========= */}
        <View style={styles.DetailsInnerContainer}>
          <Text style={styles.Headings}>Account Head</Text>
          <Text style={{color:'black'}}>Salary</Text>
        </View>

        {/* ========== PAYMENT MODE ========= */}
        <View style={styles.DetailsInnerContainer}>
          <Text style={styles.Headings}>Payment Mode</Text>
          <Text style={{color:'black'}}>Cash</Text>
        </View>

        {/* ========== Date ========= */}
        <View style={styles.DetailsInnerContainer}>
          <Text style={styles.Headings}>Date</Text>
          <Text style={{color:'black'}}>02/03/2022</Text>
        </View>

        {/* ========== PAYMENT DESCRIPTION ========= */}
        <View>
          <Text style={styles.Headings}>Payment Description</Text>
          <Text style={{color:'black'}}>
            Smart money management with asan hisab mobile app that helps you
            control your finances.
          </Text>
        </View>
        <View style={styles.DetailsInnerContainer}>
          <Text style={styles.Headings}>Attachment</Text>
          <Text style={{color:'black'}}>No Attachment Available</Text>
        </View>
      </View>

      <View style={styles.IconsContainer}>
        <TouchableOpacity>
          <EditIcon name="edit" color={Colors.blue} size={30}></EditIcon>
        </TouchableOpacity>
        <TouchableOpacity>
          <PrintIcon name="printer" color={Colors.blue} size={30}></PrintIcon>
        </TouchableOpacity>

        <TouchableOpacity>
          <ShareIcon name="share" color={Colors.blue} size={30}></ShareIcon>
        </TouchableOpacity>

        <TouchableOpacity>
          <DownloadIcon
            name="download"
            color={Colors.blue}
            size={30}></DownloadIcon>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  HeaderContainer: {
    width: '80%',
    flexDirection: 'row',
    marginTop: '9%',
    justifyContent: 'space-between',
  },

  ScreenTitle: {
    color: 'white',
    fontSize: 23,
    fontWeight: 'bold',
  },

  PaymentHeadings: {
    marginTop: '15%',
    alignItems: 'center',
    marginVertical: '10%',
  },

  Headings: {
    fontWeight: 'bold',
    marginRight: 18,
    color:'black'
  },

  DetailsContainer: {
    backgroundColor: 'white',
    width: '80%',
    justifyContent: 'center',
    alignSelf: 'center',
    padding: 10,
    borderRadius: 18,
  },

  DetailsInnerContainer: {
    flexDirection: 'row',
    marginVertical: 10,
  },
  IconsContainer: {
    width: '40%',
    alignSelf: 'center',
    flexDirection: 'row',
    marginVertical: '10%',
    justifyContent: 'space-between',
  },
});

export default TransactionDetails;
