import React from 'react';
import {
  Text,
  View,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {Colors} from '../../../assets/Colors/colors';
import PoweredByButton from '../../Components/PoweredByButton/PoweredByButton';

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
        <ScrollView style={{flex: 1}}>
          <Image
            style={{width: 300, alignSelf: 'center'}}
            resizeMode="contain"
            source={require('../../../assets/Record-Expense.png')}></Image>

          <Text style={styles.Heading}>Record Expense</Text>
          <Text style={styles.SubHeading}>
            You can record all your expense by {'\n'} business.
          </Text>
        </ScrollView>
      </LinearGradient>

      {/* ================= powered by label ================= */}
      <PoweredByButton
        navigation={navigation}
        IconColor={'white'}
        labelColor={'black'}
        bgColor={'black'}
        navigateTo={'OnBoardingScreen3'}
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
    marginTop: '12%',
    fontSize: 30,
    textAlign: 'center',
    fontWeight: 'bold',
    color: 'black',
  },

  SubHeading: {
    marginTop: '8%',
    fontSize: 17,
    textAlign: 'center',
    color: Colors.black,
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
    textAlign: 'center',
    fontSize: 20,
    color: Colors.black,
  },

  UpperContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 150,
  },

  Button: {
    marginTop: 220,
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
