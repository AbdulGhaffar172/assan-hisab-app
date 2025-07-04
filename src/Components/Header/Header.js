// GradientHeader.js
import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import BackArrowIcon from 'react-native-vector-icons/dist/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import {Colors} from '../../../assets/Colors/colors';

const GradientHeader = ({title, onBackPress}) => {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[Colors.HeaderDark, Colors.HeaderLight]}
        style={styles.gradient}>
        <TouchableOpacity onPress={onBackPress}>
          <BackArrowIcon
            style={{marginLeft: '20%'}}
            name="arrow-back"
            size={28}
            color={Colors.white}
          />
        </TouchableOpacity>
        <Text style={styles.title}>{title}</Text>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 80,
  },
  gradient: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: '6%',
  },
  title: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: '5%',
  },
});

export default GradientHeader;
