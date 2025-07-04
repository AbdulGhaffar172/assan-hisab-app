import React from 'react';
import {
  Text,
  View,
  Image,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import PoweredByButton from '../../Components/PoweredByButton/PoweredByButton';
import {Colors} from '../../../assets/Colors/colors';

const OnBoardingScreen1 = ({navigation}) => {
  return (
    <SafeAreaView style={styles.MainContainer}>
      <LinearGradient
        colors={[
          Colors.linGreenColor,
          Colors.linLightGreenColor,
          Colors.linDimGreenColor,
        ]}
        style={styles.Gradient}>
        <ScrollView>
          {/* ============ Image =============== */}
          <Image
            style={{width: 300, alignSelf: 'center'}}
            resizeMode="contain"
            source={require('../../../assets/Cash-InOut.png')}
          />

          <Text style={styles.Heading}>Cash In/Out</Text>
          <Text style={styles.SubHeading}>
            You can trace all your cash in/out {'\n'} for all kind of payments
          </Text>
        </ScrollView>
      </LinearGradient>

      <PoweredByButton
        navigation={navigation}
        IconColor={'white'}
        labelColor={'black'}
        bgColor={'black'}
        navigateTo={'OnBoardingScreen6'}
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
    marginTop: '12%',
    textAlign: 'center',
    fontWeight: 'bold',
    color: Colors.black,
  },

  PoweredByLabel: {
    marginTop: '2%',
    fontSize: 20,
    textAlign: 'center',
    color: 'black',
  },

  SubHeading: {
    marginTop: '6%',
    fontSize: 17,
    textAlign: 'center',
    color: Colors.black,
  },

  Gradient: {
    width: '100%',
    height: '100%',
  },

  UpperContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 150,
  },

  Button: {
    marginTop: '50%',
    width: 60,
    height: 60,
    borderRadius: 60,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
  },

  ButtonLabel: {
    fontSize: 35,
    fontWeight: 'bold',
    color: 'white',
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
