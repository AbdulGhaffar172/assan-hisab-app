import React from 'react';
import {Text, Image, StyleSheet, SafeAreaView, ScrollView} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import PoweredByButton from '../../Components/PoweredByButton/PoweredByButton';
import {Colors} from '../../../assets/Colors/colors';

const OnBoardingScreen1 = ({navigation}) => {
  return (
    <SafeAreaView style={styles.MainContainer}>
      <LinearGradient
        colors={[
          Colors.linDimRedishColor,
          Colors.linLightRedishColor,
          Colors.linRedishColor,
        ]}
        style={styles.Gradient}>
        <ScrollView>
          <Image
            style={{width: 400, alignSelf: 'center'}}
            resizeMode="contain"
            source={require('../../../assets/CashBook.png')}></Image>

          <Text style={styles.Heading}>CashBook</Text>

          <Text style={styles.SubHeading}>
            You can check all your closing {'\n'}balances for Cash, Banks and{' '}
            {'\n'}Petty Cash.
          </Text>

          {/* <NextButton
            styles={styles.Button}
            onPress={() => {
              navigation.navigate('OnBoardingScreen5');
            }}
            IconColor={Colors.black}
          />

          <Text style={styles.PoweredByLabel}>Powered By {'\n'} GAP</Text> */}
        </ScrollView>
      </LinearGradient>

      <PoweredByButton
        navigation={navigation}
        IconColor={'black'}
        labelColor={'white'}
        bgColor={'white'}
        navigateTo={'OnBoardingScreen5'}
        positionStyles={{
          position: 'absolute',
          bottom: 40,
          alignSelf: 'center',
        }}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  MainContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  Heading: {
    fontSize: 30,
    textAlign: 'center',
    fontWeight: 'bold',
    color: Colors.white,
  },

  PoweredByLabel: {
    marginTop: '5%',
    fontSize: 20,
    textAlign: 'center',
    color: 'white',
  },

  SubHeading: {
    marginTop: '6%',
    fontSize: 17,
    textAlign: 'center',
    color: Colors.white,
  },

  Gradient: {
    width: '100%',
    height: '100%',
  },

  // Image: {
  //   width: '70%',
  //   alignSelf: 'center',
  // },

  UpperContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 140,
    marginTop: -60,
  },

  Button: {
    marginTop: '35%',
    width: 60,
    height: 60,
    borderRadius: 60,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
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
