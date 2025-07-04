import React from 'react';
import {Text, View, Image, StyleSheet, TextInput} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {SafeAreaView} from 'react-native-safe-area-context';
import ArrowleftIcon from 'react-native-vector-icons/dist/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import EmailIcon from 'react-native-vector-icons/dist/MaterialCommunityIcons';
import PasswordIcon from 'react-native-vector-icons/dist/FontAwesome5';
import Btn from '../../Components/Button/Button';
import {Colors} from '../../../assets/Colors/colors';

const ResetPassword = ({navigation}) => {
  return (
    <SafeAreaView style={styles.MainContainer}>
      {/* =========== BACK ARROW =============== */}
      <View style={styles.BackArrowContainer}>
        <TouchableOpacity
          onPress={() => {
            navigation.goBack();
          }}>
          <ArrowleftIcon
            style={{}}
            name="arrow-back"
            color={Colors.black}
            size={25}></ArrowleftIcon>
        </TouchableOpacity>

        {/* ========== PAGE TITLE ============ */}
        <View style={styles.TitleContainer}>
          <Text style={styles.TitleText}>Set Pasword</Text>
        </View>
      </View>

      {/* ============= INPUT FIELDS ============ */}

      <View style={styles.InputfieldsMainContainer}>
        {/* ============ EMAIL ========= */}
        <View style={styles.InputContainer}>
          <View style={styles.InputGroup}>
            <EmailIcon
              style={styles.Icons}
              name="email"
              color={Colors.white}
              size={22}></EmailIcon>
            <TextInput
              placeholder="Email"
              style={styles.Input}
              placeholderTextColor={Colors.white}></TextInput>
          </View>
        </View>

        {/* ========== PASSWORD =========== */}
        <View style={styles.InputContainer}>
          <View style={styles.InputGroup}>
            <PasswordIcon
              style={styles.Icons}
              name="key"
              color="white"
              size={25}></PasswordIcon>
            <TextInput
              placeholder="Phone Number"
              placeholderTextColor={Colors.white}></TextInput>
          </View>
        </View>
      </View>
      {/* ========== REGISTER BUTTON ======= */}
      <View style={styles.VerifyButtonContainer}>
        <Btn title="Register" color={Colors.black}></Btn>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  MainContainer: {
    flex: 1,
  },

  InputfieldsMainContainer: {
    alignItems: 'center',
  },

  BackArrowContainer: {
    marginTop: '10%',
    marginLeft: '10%',
  },

  TitleContainer: {
    marginTop: '3%',
    marginBottom: '30%',
    marginLeft: '28%',
  },

  TitleText: {
    color: '#394b8d',
    fontSize: 22,
    fontWeight: 'bold',
  },

  OPTmainContainer: {
    alignSelf: 'center',
  },

  OPTinputGroupContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },

  OPTtext: {
    marginBottom: '8%',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 13,
  },

  Inputstyles: {
    backgroundColor: 'rgba(0, 0, 0, 0.62)',
    width: '19%',
  },

  OPTresendContainer: {
    marginTop: '8%',
  },

  OPTresendtext: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 13,
  },

  OPTResendLink: {
    marginTop: 10,
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 13,
    color: '#394b8d',
  },
  VerifyButtonContainer: {
    marginTop: -8,
  },

  InputContainer: {
    width: '70%',
    marginBottom: 30,
  },
  InputGroup: {
    flexDirection: 'row',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  Icons: {
    backgroundColor: 'black',
    padding: 10,
  },
});

export default ResetPassword;
