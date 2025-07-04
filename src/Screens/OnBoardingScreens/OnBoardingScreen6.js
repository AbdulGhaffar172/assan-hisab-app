import React from 'react';
import {
  Text,
  View,
  Image,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import GetStartedButton from '../../Components/GetStartedButton/GetStartedButton';
import {Colors} from '../../../assets/Colors/colors';

const OnBoardingScreen1 = ({navigation}) => {
  return (
    <SafeAreaView style={styles.MainContainer}>
      <LinearGradient
        colors={[
          Colors.linBluishColor,
          Colors.linDimBluishColor,
          Colors.linLightBluishColor,
        ]}
        style={styles.Gradient}>
        <ScrollView>
          <Image
            style={{width: 300, alignSelf: 'center'}}
            resizeMode="contain"
            source={require('../../../assets/Reports.png')}></Image>
          <Text style={styles.Heading}>Reports</Text>
          <Text style={styles.SubHeading}>
            You have different reports to analyze {'\n'} your profie, growth or
            cash in/out, which {'\n'}can help in submitting your tax return.{' '}
            {'\n'} for all kind of payments
          </Text>

          

          {/* <View style={{width: '50%', alignSelf: 'center'}}>
            <TouchableOpacity
              onPress={() => {
                navigation.navigate('SignUp');
              }}
              style={styles.Button}>
              <Text style={styles.ButtonLabel}>Get Started</Text>
              <AntDesign
                name="arrowright"
                color="white"
                size={22}
                style={{paddingLeft: 25}}></AntDesign>
            </TouchableOpacity>
          </View>

          <View style={styles.PoweredByLabelContainer}>
            <Text style={styles.PoweredByLabel}>Powered By {'\n'} GAP</Text>
          </View> */}
        </ScrollView>

        {/* =============== Get started button ================ */}
        <GetStartedButton
          navigation={navigation}
          navigateTo={'SignIn'}
          positionStyles={{
            position: 'absolute',
            bottom: 80,
            alignSelf: 'center',
          }}
        />
      </LinearGradient>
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
    // lineHeight: 25,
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
    marginBottom: 100,
  },

  Button: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderRadius: 3,
    backgroundColor: Colors.ButtonDarkBlueColor,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,

    shadowColor: 'black',
    shadowOffset: {
      width: 5,
      height: 5,
    },

    shadowOpacity: 50,

    shadowRadius: 4,
    elevation: 5,
  },

  ButtonLabel: {
    fontSize: 18,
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
