import React, {useEffect, useState} from 'react';
import {
  Text,
  View,
  ImageBackground,
  StyleSheet,
  TouchableOpacity,
  Alert
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Button from '../../Components/Button/Button';
import {Colors} from '../../../assets/Colors/colors';
import Images from '../../../assets/Images/Images';
import InputFieldwithIcon from '../../Components/InputFieldWithIcon/InputFieldWithIcon';
import EmailIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import ArrowleftIcon from 'react-native-vector-icons/Ionicons';

const SignUp = ({navigation}) => {
  const [storedEmail, setStoredEmail] = useState('');
  const [email, setEmail] = useState('');
  useEffect(() => {
    const fetchEmail = async () => {
      try {
        const email = await AsyncStorage.getItem('userEmail');
        if (email) {
          setStoredEmail(email);
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchEmail();
  }, []);

  return (
    <SafeAreaView>
    {/* ========= Logo ========== */}
    <ImageBackground
      source={Images.TillAuthBackground}
      style={{width: '100%', height: '100%'}}
      resizeMode="cover">
      {/* =========== BACK ARROW =============== */}
      <TouchableOpacity
        onPress={() => {
          navigation.goBack();
        }}
        style={styles.BackArrow}>
        <ArrowleftIcon
          style={styles.Icons}
          name="arrow-back"
          color={Colors.black}
          size={25}></ArrowleftIcon>
      </TouchableOpacity>
      <View style={styles.BackArrowContainer}>
        {/* ========== PAGE TITLE ============ */}
        <View style={styles.TitleContainer}>
          <Text style={styles.TitleText}>Forgot Password</Text>
        </View>
      </View>

      <View style={styles.MainContainer}>
        {/* ============ User Name ========= */}
        <View style={styles.InputContainer}>
          <InputFieldwithIcon
            Icon={EmailIcon}
            IconSize={24}
            iconName="email"
            placeholder="Email"
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType={'email-address'}
            value={email}
            secureTextEntry={false}
            onChangeText={text => setEmail(text)}
          />
        </View>

        {/* ========== Text =========== */}

        <Text
          style={{
            textAlign: 'center',
            fontWeight: 'bold',
            marginBottom: 30,
            color: Colors.Grey,
          }}>
          We have sent you a code {'\n'} to {storedEmail}
        </Text>

        {/* ========== NEXT BUTTON ======= */}
        <TouchableOpacity
          onPress={() => {
            if(email === storedEmail){
              navigation.navigate('SetPassword');
            } else {
              Alert.alert('Invalid email');
            }
          }}>
          <Button title="Continue" styles={styles.Button} />
        </TouchableOpacity>
      </View>
    </ImageBackground>
  </SafeAreaView>
);
};

const styles = StyleSheet.create({
  MainContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  signUpLabel: {
    fontSize: 20,
    marginTop: 30,
    marginBottom: 30,
    color: '#394b8d',
    fontWeight: 'bold',
  },

  InputGroup: {
    flexDirection: 'row',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },

  Logo: {
    height: 160,
    width: 160,
  },

  Icons: {
    padding: 10,
  },

  InputContainer: {
    width: '65%',
  },

  AlradyAccount: {
    flexDirection: 'row',
  },

  linearGradientStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '100%',
    elevation: 0,
    paddingHorizontal: 12,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },

  Button: {
    paddingVertical: '3%',
    paddingHorizontal: '15%',
    backgroundColor: Colors.black,
    opacity: 0.8,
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
});

export default SignUp;
