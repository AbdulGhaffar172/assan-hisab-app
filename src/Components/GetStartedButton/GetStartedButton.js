import React from 'react';
import {Text, StyleSheet, TouchableOpacity, View} from 'react-native';
import {Colors} from '../../../assets/Colors/colors';
import AntDesign from 'react-native-vector-icons/dist/AntDesign';
import PoweredByLabel from '../../Components/PoweredByLabel.component';

const OnBoardingScreen1 = ({
  navigation,
  navigateTo,
  IconColor,
  positionStyles,
  labelColor,
  bgColor,
}) => {
  console.log(navigateTo);
  return (
    <View style={positionStyles}>
      <TouchableOpacity
        onPress={() => {
          navigation.navigate(navigateTo);
        }}
        style={styles.Button}>
        <Text style={styles.ButtonLabel}>Get Started</Text>
        <AntDesign
          name="arrowright"
          color="white"
          size={22}
          style={{paddingLeft: 25}}></AntDesign>
      </TouchableOpacity>

      <PoweredByLabel styles={{color: labelColor, marginVertical: 20}}>
        Powered By {'\n'}GAP
      </PoweredByLabel>

      {/* ========================================= */}
    </View>
  );
};

const styles = StyleSheet.create({
  Button: {
    flexDirection: 'row',
    width: 180,
    alignSelf: 'center',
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

  SubHeading: {
    marginTop: '8%',
    fontSize: 17,
    textAlign: 'center',
    color: Colors.white,
  },

  PoweredByLabel: {
    fontSize: 20,
    color: 'white',
  },

  PoweredByLabelContainer: {
    marginTop: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default OnBoardingScreen1;
