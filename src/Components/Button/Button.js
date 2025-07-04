import {react} from 'react';
import {StyleSheet, Text, Dimensions, TouchableOpacity} from 'react-native';
const {height, width} = Dimensions.get('window');
import {Colors} from '../../../assets/Colors/colors';
const ButtonFont = width * 0.052;

const ButtonNext = ({title, styles, onPress}) => {
  return (
    <Text style={[styling.ButtonLabel, styles]} onPress={onPress}>
      {title}
    </Text>
  );
};

const styling = StyleSheet.create({
  ButtonLabel: {
    fontSize: ButtonFont,
    fontWeight: 'bold',
    color: Colors.white,
    textAlign: 'center',
    marginBottom: '5%',
  },

  // Shadow: {
  //   elevation: 5,
  //   shadowColor: '#000',
  //   shadowOffset: {width: 0, height: 2},
  //   shadowOpacity: 0.3,
  //   shadowRadius: 4,
  // },
});

export default ButtonNext;
