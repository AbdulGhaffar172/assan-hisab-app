import React, {useEffect} from 'react';
import {Text, ImageBackground, StyleSheet, Image, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import {Colors} from '../../../assets/Colors/colors';
import Images from '../../../assets/Images/Images';

const OnBoardingScreen1 = ({navigation}) => {
  useEffect(() => {
    setTimeout(() => {
      navigation.navigate('OnBoardingScreen1');
      console.log('OnBoardingScreen1');
    }, 2000);
  }, []);

  return (
    <SafeAreaView style={styles.MainContainer}>
      <LinearGradient
        colors={[Colors.white, Colors.lightGrey]}
        style={styles.linearGradientStyle}>
        {/* ========= BackGround Image ========== */}
        <ImageBackground
          source={Images.TillAuthBackground}
          style={{width: '100%', height: '100%'}}
          resizeMode="cover">
          {/* ========= Logo ========== */}
          <View style={styles.LogoContainer}>
            <Image
              resizeMode="contain"
              source={require('../../../assets/Asan-hisab-logo.png')}
              style={styles.Logo}></Image>
          </View>
        </ImageBackground>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  MainContainer: {
    width: '100%',
    height: '100%',
  },

  LogoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  Logo: {
    height: 200,
    width: 200,
  },

  gradient: {
    flex: 1,
  },
  linearGradientStyle: {
    flexDirection: 'row',
    width: '100%',
    height: '100%',
    elevation: 0,
  },
});

export default OnBoardingScreen1;
