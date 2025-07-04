import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ScrollView,
} from 'react-native';
import {React, useState, useRef} from 'react';
import BackArrowIcon from 'react-native-vector-icons/dist/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import {Colors} from '../../../assets/Colors/colors';
import Btn from '../../Components/Button/Button';
const {height, width} = Dimensions.get('window');

const TransactionDetails = ({navigation}) => {
  //const {height, width} = Dimensions.get('window');
  const [modalVisible, setModalVisible] = useState(false);

  useState(false);

  const toggleModal = () => {
    setModalVisible(!modalVisible);
  };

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
          <Text style={styles.ScreenTitle}>Generate Invoice</Text>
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

        <View style={styles.mainContentContainer}>
          <Btn
            title="Payable"
            color={Colors.black}
            styles={styles.Button}
            onPress={() => {
              navigation.navigate('PayableInvoice');
            }}></Btn>

          <Btn
            title="Receivable"
            color={Colors.black}
            styles={styles.Button2}
            onPress={() => {
              navigation.navigate('PayableInvoice');
            }}></Btn>
        </View>

        {/* ================================================================== */}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  HeaderContainer: {
    width: '66%',
    flexDirection: 'row',
    marginTop: '9%',
    justifyContent: 'space-between',
  },

  ScreenTitle: {
    color: 'white',
    fontSize: 23,
    fontWeight: 'bold',
  },

  mainContentContainer: {
    marginTop: '50%',
    alignSelf: 'center',
  },

  Button: {
    paddingVertical: '3.2%',
    paddingHorizontal: '16%',
    backgroundColor: '#850707',
    borderRadius: 15,
  },

  Button2: {
    marginTop: '3%',
    paddingVertical: '3.2%',
    paddingHorizontal: '10%',
    backgroundColor: '#07570a',
    borderRadius: 15,
  },
});

export default TransactionDetails;
