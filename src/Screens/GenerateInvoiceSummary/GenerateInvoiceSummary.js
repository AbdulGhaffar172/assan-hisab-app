import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import {React, useState, useRef, useEffect} from 'react';
import BackArrowIcon from 'react-native-vector-icons/dist/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import {Colors} from '../../../assets/Colors/colors';
import Btn from '../../Components/Button/Button';
import Images from '../../../assets/Images/Images';
import EditIcon from 'react-native-vector-icons/dist/FontAwesome5';
import PrintIcon from 'react-native-vector-icons/dist/AntDesign';
import ShareIcon from 'react-native-vector-icons/dist/Fontisto';
import DownloadIcon from 'react-native-vector-icons/dist/FontAwesome';
import {DataTable} from 'react-native-paper';

const InvoiceTransactionDetails = ({navigation}) => {
  return (
    <SafeAreaView>
      <ScrollView>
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

        {/* ================ Summary container ============== */}
        <View style={styles.SummaryContainer}>
          <Text style={[styles.Heading, {color: Colors.blue}]}>Summary</Text>

          {/* ========= Summary Items =========== */}
          <View style={styles.SummaryItem}>
            <Text style={[styles.TextStyle, {color: '#2b2b2b'}]}>
              Sub Total
            </Text>
            <Text
              style={[styles.BarStyles, styles.TextStyle, {color: '#2b2b2b'}]}>
              Rs 20,000/-{' '}
            </Text>
          </View>

          <View style={styles.SummaryItem}>
            <Text style={styles.NormalText}>Discount</Text>
            <Text style={[styles.BarStyles, {fontSize: 17}]}>10% </Text>
          </View>

          <View style={styles.SummaryItem}>
            <Text style={styles.NormalText}>Tax(15%)</Text>
            <Text style={[styles.BarStyles, {fontSize: 17}]}>Rs 0 </Text>
          </View>

          <View style={styles.SummaryItem}>
            <Text style={[styles.TextStyle, {color: '#377639'}]}>
              Grand Total
            </Text>
            <Text
              style={[styles.BarStyles, styles.TextStyle, {color: '#377639'}]}>
              Rs 20,000/-{' '}
            </Text>
          </View>

          {/* ================= 2 Buttons ============ */}
          <View style={styles.ButtonContainer}>
            <TouchableOpacity onPress={() => {}}>
              <Text
                style={[
                  styles.ButtonLabel,
                  {
                    backgroundColor: Colors.black,
                    color: 'white',
                    paddingVertical: '4%',
                    paddingHorizontal: '13%',
                  },
                ]}>
                Preview
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => {}}>
              <Text
                style={[
                  styles.ButtonLabel,
                  {
                    backgroundColor: Colors.ButtonDarkBlueColor,
                    color: 'white',
                    paddingVertical: '4%',
                    paddingHorizontal: '16%',
                  },
                ]}>
                Save
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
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
  },

  SummaryContainer: {
    marginTop: '13%',
    width: '80%',
    justifyContent: 'space-between',
    alignSelf: 'center',
  },

  SummaryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  BarStyles: {
    backgroundColor: Colors.white,
    paddingVertical: 18,
    width: '50%',
    textAlign: 'center',
    borderRadius: 12,
    marginBottom: 15,

    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },

  ButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: '8%',
    marginRight: -10,
  },

  ButtonLabel: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    marginRight: 10,
  },

  TextStyle: {
    fontWeight: 'bold',
    fontSize: 17,
  },

  Heading: {
    fontWeight: 'bold',
    fontSize: 20,
    marginBottom: '3%',
  },

  NormalText: {
    fontSize: 17,
  },
});

export default InvoiceTransactionDetails;
