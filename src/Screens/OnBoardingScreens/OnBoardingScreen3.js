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
          Colors.linLightBlueColor,
          Colors.linDimLightBlueColor,
          Colors.linGreyLightBlueColor,
        ]}
        style={styles.Gradient}>
        <ScrollView>
          <Image
            style={{width: 300, alignSelf: 'center'}}
            resizeMode="contain"
            source={require('../../../assets/Generate-invoice.png')}></Image>

          <Text style={styles.Heading}>Generate invoice</Text>

          <Text style={styles.SubHeading}>
            You can generate invoice for {'\n'}customers or vendors to {'\n'}
            determine payables and {'\n'}receivables.
          </Text>

          {/* <View style={styles.LowerContainer}> */}
          {/* <NextButton
            styles={styles.Button}
            onPress={() => {
              navigation.navigate('OnBoardingScreen4');
            }}
            IconColor={Colors.white}
          />

          <View style={styles.PoweredByLabelContainer}>
            <Text style={styles.PoweredByLabel}>Powered By {'\n'} GAP</Text>
          </View> */}
        </ScrollView>
      </LinearGradient>
      {/* =================================== */}
      <PoweredByButton
        navigation={navigation}
        IconColor={'white'}
        labelColor={'black'}
        bgColor={'black'}
        navigateTo={'OnBoardingScreen4'}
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
    color: Colors.blue,
  },

  SubHeading: {
    marginTop: '7%',
    fontSize: 17,
    textAlign: 'center',
    color: Colors.blue,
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
    textAlign: 'center',
    color: 'black',
  },

  UpperContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 90,
  },

  Button: {
    marginTop: '35%',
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
