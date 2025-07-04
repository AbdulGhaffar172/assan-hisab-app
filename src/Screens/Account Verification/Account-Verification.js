import React, {useRef, useState} from 'react';
import {
  Text,
  View,
  StyleSheet,
  TextInput,
  SafeAreaView,
  ImageBackground,
  Alert,
} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';
import ArrowleftIcon from 'react-native-vector-icons/Ionicons';
import Button from '../../Components/Button/Button';
import {Colors} from '../../../assets/Colors/colors';
import Images from '../../../assets/Images/Images';

const AccountVerification = ({navigation}) => {
  const otpInputs = useRef([]);
  const [otp, setOtp] = useState(['', '', '', '']);

  const focusInput = index => {
    if (otpInputs.current[index]) {
      otpInputs.current[index].focus();
    }
  };

  const handleOTPChange = (text, index) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text === '') {
      focusInput(index - 1);
    } else if (text.length === 1) {
      focusInput(index + 1);
    }
  };

  const handleVerify = () => {
    const isOtpComplete = otp.every(digit => digit !== '');
    if (isOtpComplete) {
      const otpCode = otp.join('');
      console.log('Entered OTP:', otpCode);
      navigation.navigate('SetPassword');
    } else {
      Alert.alert('Incomplete OTP', 'Please enter the full 4-digit code.');
    }
  };

  return (
    <SafeAreaView>
      <ImageBackground
        source={Images.TillAuthBackground}
        style={{width: '100%', height: '100%'}}
        resizeMode="cover">
        
        {/* Back Arrow */}
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.BackArrow}>
          <ArrowleftIcon
            style={styles.Icons}
            name="arrow-back"
            color={Colors.black}
            size={25}
          />
        </TouchableOpacity>

        <View style={styles.BackArrowContainer}>
          <View style={styles.TitleContainer}>
            <Text style={styles.TitleText}>Account Verification</Text>
          </View>
        </View>

        {/* OTP Input */}
        <View style={styles.OPTmainContainer}>
          <Text style={styles.OPTtext}>Enter your OTP code here</Text>
          <View style={styles.OPTinputGroupContainer}>
            {otp.map((value, index) => (
              <TextInput
                key={index}
                style={styles.Inputstyles}
                keyboardType="numeric"
                cursorColor={Colors.white}
                placeholderTextColor={Colors.white}
                maxLength={1}
                value={value}
                ref={ref => (otpInputs.current[index] = ref)}
                onChangeText={text => handleOTPChange(text, index)}
                onKeyPress={({nativeEvent}) => {
                  if (
                    nativeEvent.key === 'Backspace' &&
                    otpInputs.current[index].isFocused()
                  ) {
                    focusInput(index - 1);
                  }
                }}
              />
            ))}
          </View>
        </View>

        {/* Resend Link */}
        <View style={styles.OPTresendContainer}>
          <Text style={styles.OPTresendtext}>Didn't receive any code?</Text>
          <TouchableOpacity onPress={() => {}}>
            <Text style={styles.OPTResendLink}>Resend a new Code</Text>
          </TouchableOpacity>
        </View>

        {/* Verify Button */}
        <View style={styles.VerifyButtonContainer}>
          <TouchableOpacity onPress={handleVerify}>
            <Button title="Verify" styles={styles.Button} />
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  MainContainer: {},

  Button: {
    paddingVertical: '3.2%',
    paddingHorizontal: '16%',
    backgroundColor: Colors.black,
  },

  BackArrow: {
    marginTop: '10%',
    marginLeft: '10%',
  },

  TitleContainer: {
    marginTop: '3%',
    marginBottom: '18%',
    alignSelf: 'center',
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
    textAlign: 'center',
    color: Colors.Grey,
  },

  Inputstyles: {
    backgroundColor: 'rgba(0, 0, 0, 0.62)',
    width: '19%',
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
    fontSize: 17,
  },

  OPTresendContainer: {
    marginTop: '8%',
  },

  OPTresendtext: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 13,
    color: Colors.Grey,
  },

  OPTResendLink: {
    marginTop: 10,
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 13,
    color: '#394b8d',
  },
  VerifyButtonContainer: {
    marginTop: '5%',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default AccountVerification;
