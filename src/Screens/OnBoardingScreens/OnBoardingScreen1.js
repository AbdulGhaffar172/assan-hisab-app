import React from 'react';
import {
  Text,
  Image,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {Colors} from '../../../assets/Colors/colors';
import Images from '../../../assets/Images/Images';
import PoweredByButton from '../../Components/PoweredByButton/PoweredByButton';

const OnBoardingScreen1 = ({navigation}) => {
  return (
    <SafeAreaView style={styles.MainContainer}>
      <LinearGradient
        colors={[Colors.lintopcol, Colors.linmidcol, Colors.linbotcol]}
        style={styles.Gradient}>
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Image
            style={styles.Image}
            resizeMode="contain"
            source={Images.RecordIncome}></Image>

          <Text style={styles.Heading}>Record Income</Text>
          <Text style={styles.SubHeading}>
            You can record all your income by {'\n'} business.
          </Text>

          {/* =========================================== */}

          {/* <NextButton
              styles={styles.Button}
              onPress={() => {
                navigation.navigate('OnBoardingScreen2');
              }}
              IconColor={Colors.black}
            />

            <PoweredByLabel styles={{color: Colors.white, marginTop: '5%'}}>
              Powered By {'\n'}GAP
            </PoweredByLabel> */}

          {/* ========================================= */}
        </View>
        {/* ==================== */}
        <PoweredByButton
          navigation={navigation}
          IconColor={'black'}
          labelColor={'white'}
          bgColor={'white'}
          navigateTo={'OnBoardingScreen2'}
          positionStyles={{
            position: 'absolute',
            bottom: 40,
            alignSelf: 'center',
          }}
        />
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  MainContainer: {
    height: '100%',
  },

  Button: {
    marginTop: 220,
    backgroundColor: Colors.white,
  },

  Heading: {
    marginTop: '12%',
    fontSize: 30,
    textAlign: 'center',
    fontWeight: 'bold',
    color: 'white',
  },

  SubHeading: {
    marginTop: '8%',
    fontSize: 17,
    textAlign: 'center',
    color: Colors.white,
  },

  Gradient: {
    width: '100%',
    height: '100%',
  },

  Image: {
    width: '70%',
    alignSelf: 'center',
  },

  PoweredByLabel: {
    fontSize: 20,
    color: 'white',
  },

  UpperContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '25%',
    marginTop: '-10%',
  },

  ButtonLabel: {
    fontSize: 35,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 3,
  },

  PoweredByLabelContainer: {
    marginTop: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },

  LowerContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  linearGradientStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 100,
    elevation: 0,
    paddingHorizontal: 12,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
});

export default OnBoardingScreen1;
