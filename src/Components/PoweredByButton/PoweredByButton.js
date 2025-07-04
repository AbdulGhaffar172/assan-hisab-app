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
import NextButton from '../../Components/RoundNextButton';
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
      <NextButton
        styles={[styles.Button, {backgroundColor: bgColor}]}
        onPress={() => {
          navigation.navigate(navigateTo);
        }}
        IconColor={IconColor}
      />

      <PoweredByLabel styles={{color: labelColor, marginVertical: 20}}>
        Powered By {'\n'}GAP
      </PoweredByLabel>

      {/* ========================================= */}
    </View>
  );
};

const styles = StyleSheet.create({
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
