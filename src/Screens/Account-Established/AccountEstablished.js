import React from 'react';
import {
  View,
  SafeAreaView,
  Text,
  StyleSheet,
  ImageBackground,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import CheckMarkIcon from 'react-native-vector-icons/dist/FontAwesome';
import {Colors} from '../../../assets/Colors/colors';
import Btn from '../../Components/Button/Button';
import Images from '../../../assets/Images/Images';

const AccountEstablished = ({navigation}) => {
  return (
    <SafeAreaView>
      <ImageBackground
        source={Images.RegisterBackgroundImage}
        style={{width: '100%', height: '100%'}}
        resizeMode="cover">
        {/* =========== Check Mark =========== */}
        <View style={Styles.mainContainer}>
          <LinearGradient
            colors={[Colors.checkDark, Colors.checkLight]}
            style={Styles.checkMarkGradient}>
            <CheckMarkIcon
              name="check"
              size={45}
              color={Colors.white}
              style={Styles.CheckMarkIcon}></CheckMarkIcon>
          </LinearGradient>

          {/* ============= Text =============== */}

          <View style={Styles.TextContainer}>
            <Text style={Styles.TextStyles}>Your Account has been</Text>
            <Text style={Styles.TextStyles}>Successfully Established</Text>
          </View>
          {/* ================ Button ============= */}

          <Btn
            title="Get Started"
            onPress={() => {
              navigation.navigate('Parent');
            }}
            styles={Styles.Button}></Btn>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
};

const Styles = StyleSheet.create({
  mainContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '30%',
  },

  checkMarkGradient: {
    width: 70,
    height: 70,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 70,
  },

  CheckMarkIcon: {
    borderRadius: 30,
  },
  Button: {
    paddingVertical: '3.2%',
    paddingHorizontal: '16%',
    backgroundColor: Colors.black,
  },

  TextStyles: {
    fontWeight: 'bold',
    fontStyle: 'italic',
    fontSize: 26,
    color: '#3b5295',
  },

  TextContainer: {
    marginVertical: '30%',
  },
});
export default AccountEstablished;
