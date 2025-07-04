import React, {useEffect, useState} from 'react';
import {Text, View, Image, StyleSheet, ImageBackground} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {SafeAreaView} from 'react-native-safe-area-context';
import EmailIcon from 'react-native-vector-icons/dist/MaterialCommunityIcons';
import PasswordIcon from 'react-native-vector-icons/dist/FontAwesome5';
import Button from '../../Components/Button/Button';
import {Colors} from '../../../assets/Colors/colors';
import Images from '../../../assets/Images/Images';
import InputFieldwithIcon from '../../Components/InputFieldWithIcon/InputFieldWithIcon';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SignIn = ({navigation}) => {
  const [email, setEmail] = useState('');
  const [Password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      const storedEmail = await AsyncStorage.getItem('userEmail');
      const storedPassword = await AsyncStorage.getItem('userPassword');
  
      if (email === storedEmail && Password === storedPassword) {
        navigation.navigate('Parent');
      } else {
        alert('Invalid email or password');
      }
    } catch (error) {
      console.error('Login error:', error);
    }
  };
  useEffect(() => {
 
    console.log('Global Email:', globalThis.email);
    console.log('Global Password:', globalThis.password); 
    
    // Optional: Prefill email field
    // if (globalThis.email) {
    //   setEmail(globalThis.email);
    // }
  }, [globalThis.email, globalThis.password]);
  
  return (
    <SafeAreaView>
      <ImageBackground
        source={Images.TillAuthBackground}
        style={styles.BackgroundImageStyles}
        resizeMode="cover">
        {/* ========= Logo ========== */}
        <View style={styles.MainContainer}>
          <Image
            resizeMode="contain"
            source={Images.AsanHisabLogo}
            style={styles.Logo}></Image>
          {/* ============ EMAIL ========= */}
          <View style={styles.InputContainer}>
            <InputFieldwithIcon
              Icon={EmailIcon}
              iconName="email"
              IconSize={25}
              placeholder="Email"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              onChangeText={setEmail}
              value={email}
            />
          </View>

          {/* ========== PASSWORD =========== */}
          <View style={styles.InputContainer}>
            <InputFieldwithIcon
              Icon={PasswordIcon}
              iconName="key"
              IconSize={25}
              placeholder="Password"
              keyboardType={'default'}
              autoCapitalize="none"
              autoCorrect={false}
              secureTextEntry={true}
              value={Password}
              onChangeText={setPassword}
            />
            
            
            <TouchableOpacity
              onPress={() => {
                navigation.navigate('ForgotPassword');
              }}>
              <Text style={styles.ForgotPassword}>Forgot Password?</Text>
            </TouchableOpacity>
          </View>

          {/* =========== Login BUTTON ============ */}
          <View style={styles.NextBtnContainer}>
            <Button
              title="Login"
              color={Colors.black}
              styles={styles.Button}
              onPress={() => {
                // handleLogin();
                navigation.navigate('Parent');
              }}></Button>

            <View style={styles.AlradyAccount}>
              <Text style={{color: 'black'}}>Don't have account? </Text>
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate('SignUp');
                }}>
                <Text style={{color: Colors.blue, fontWeight: 'bold'}}>
                  SignUp
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  MainContainer: {
    marginTop: '20%',
    justifyContent: 'center',
    alignItems: 'center',
  },

  Button: {
    paddingVertical: '3.2%',
    paddingHorizontal: '16%',
    backgroundColor: Colors.black,
    opacity: 0.8,
  },

  Logo: {
    height: 160,
    width: 160,
    marginBottom: 50,
  },

  InputContainer: {
    width: '70%',
  },

  AlradyAccount: {
    flexDirection: 'row',
  },

  ForgotPassword: {
    textAlign: 'right',
    fontWeight: 'bold',
    fontSize: 13,
    color: Colors.blue,
    marginBottom: 15,
  },

  BackgroundImageStyles: {width: '100%', height: '100%'},
});

export default SignIn;
