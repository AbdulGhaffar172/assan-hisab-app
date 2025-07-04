import React, { useState, useEffect } from 'react';
import {Text, View, Image, StyleSheet, ImageBackground, Alert} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {SafeAreaView} from 'react-native-safe-area-context';
import UserIcon from 'react-native-vector-icons/dist/FontAwesome';
import TelephoneIcon from 'react-native-vector-icons/dist/Foundation';
import EmailIcon from 'react-native-vector-icons/dist/MaterialCommunityIcons';
import Button from '../../Components/Button/Button';
import {Colors} from '../../../assets/Colors/colors';
import Images from '../../../assets/Images/Images';
import InputFieldwithIcon from '../../Components/InputFieldWithIcon/InputFieldWithIcon';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SignUp = ({navigation}) => {
  const [name, setName] = useState();
  const [phone, setPhone] = useState();
  const [email, setEmail] = useState();

  useEffect(() => {
    globalThis.name = name;
    globalThis.email = email;
    globalThis.phone = phone;
  }, [name, email, phone]);
  
  return (
    <SafeAreaView>
      {/* ========= Logo ========== */}
      <ImageBackground
        source={Images.TillAuthBackground}
        style={{width: '100%', height: '100%'}}
        resizeMode="cover">
        <View style={styles.MainContainer}>
          {/* ===== SignUp Label ======= */}
          <Image
            resizeMode="contain"
            source={require('../../../assets/Asan-hisab-logo.png')}
            style={styles.Logo}></Image>
          <Text style={styles.signUpLabel}>SignUp</Text>

          {/* ============ User Name ========= */}
          <View style={styles.InputContainer}>
            <InputFieldwithIcon
              Icon={UserIcon}
              IconSize={24}
              iconName="user-circle-o"
              placeholder="Name"
              autoCapitalize="none"
              autoCorrect={false}
              value={name}
              onChangeText={(name)=>{
                  setName(name);
              }}
            />
          </View>
          {/* <Text style={{color:'black'}}>{name}</Text> */}
          {/* ========== Phone Number =========== */}
          <View style={styles.InputContainer}>
            <InputFieldwithIcon
              Icon={TelephoneIcon}
              IconSize={32}
              iconName="telephone"
              placeholder="Phone"
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="numeric"
              value={phone}
              onChangeText={(phone)=>{
                setPhone(phone);
            }}
            />
          </View>

          {/* ========= Email =========== */}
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
              onChangeText={(email)=>{
                setEmail(email);
            }}
            />
          </View>

          {/* ========== NEXT BUTTON ======= */}
          <TouchableOpacity
  onPress={async () => {
    if (!name || !phone || !email) {
      Alert.alert('Error', 'All fields are required.');
    } else {
      try {
        await AsyncStorage.setItem('userName', name.toString());
        await AsyncStorage.setItem('userPhone', phone.toString());
        await AsyncStorage.setItem('userEmail', email.toString());
        navigation.navigate('AccountVerification');
      } catch (error) {
        console.error('Error saving user data:', error);
      }
    }
  }}
>
  <Button title="Next" styles={styles.Button} />
</TouchableOpacity>




          {/* ========== Already have an account ============ */}
          <View style={styles.AlradyAccount}>
            <Text style={{color: 'black'}}>Already have account? </Text>
            <TouchableOpacity
              onPress={() => {
                navigation.navigate('SignIn');
              }}>
              <Text style={{color: Colors.blue, fontWeight: 'bold'}}>
                SignIn
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  MainContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 60,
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
    backgroundColor: 'black',
    padding: 10,
  },

  InputContainer: {
    width: '65%',
    marginBottom: 10,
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
    paddingVertical: '3.2%',
    paddingHorizontal: '16%',
    backgroundColor: Colors.black,
    opacity: 0.8,
  },
});

export default SignUp;
