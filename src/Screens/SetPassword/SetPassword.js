import React, { useState ,useEffect} from 'react';
import {Text, View, Image, StyleSheet, ImageBackground, Alert} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {SafeAreaView} from 'react-native-safe-area-context';
import Button from '../../Components/Button/Button';
import {Colors} from '../../../assets/Colors/colors';
import Images from '../../../assets/Images/Images';
import InputFieldwithIcon from '../../Components/InputFieldWithIcon/InputFieldWithIcon';
import keyIcons from 'react-native-vector-icons/dist/FontAwesome5';
import ArrowleftIcon from 'react-native-vector-icons/dist/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SignUp = ({navigation}) => {
  const[password, setPassword] = useState('');
  const[confirmPassword, setConfirmPassword] = useState('');
  const handleregister = async () => {
    if(!password || !confirmPassword){
      Alert.alert('Please enter password');
    } else if(password.length < 6){
      Alert.alert('Password must be at least 6 characters long');
    } else if (password === confirmPassword) {
      try {
        await AsyncStorage.setItem('userPassword', password);
        navigation.navigate('Swiper');
      } catch (error) {
        console.error('Error saving password:', error);
      }
    } else {
      Alert.alert('Passwords do not match');
    }
  };
  useEffect(() => {
    globalThis.password = password;
  }, [password]);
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
            <Text style={styles.TitleText}>Set Password</Text>
          </View>
        </View>

        <View style={styles.MainContainer}>
          {/* ============ User Name ========= */}
          <View style={styles.InputContainer}>
            <InputFieldwithIcon
              Icon={keyIcons}
              IconSize={24}
              iconName="key"
              placeholder="Password"
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType={'default'}
              value={password}
              onChangeText={(text) => setPassword(text)}
              secureTextEntry={true}

            />
          </View>

          {/* ========== Phone Number =========== */}
          <View style={styles.InputContainer}>
            <InputFieldwithIcon
              Icon={keyIcons}
              IconSize={24}
              iconName="key"
              placeholder="Confirm Password"
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType={'default'}
              value={confirmPassword}
              onChangeText={(text) => setConfirmPassword(text)}
              secureTextEntry={true}
            />
          </View>

          {/* ========== NEXT BUTTON ======= */}
          <TouchableOpacity
            onPress={() => {
              // navigation.navigate('Swiper');
              handleregister();
            }}>
            <Button title="Register" styles={styles.Button} />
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
