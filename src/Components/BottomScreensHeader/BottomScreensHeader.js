import React from 'react';
import {View, Text, TouchableOpacity, Image, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import HamBurgerIcon from 'react-native-vector-icons/dist/Ionicons';
import {Colors} from '../../../assets/Colors/colors';
import Images from '../../../assets/Images/Images';

const Header = ({navigation, title}) => {
  return (
    <View>
      {/* Background Radious of Header */}
      <LinearGradient
        colors={[Colors.HeaderDark, Colors.HeaderLight]}
        style={styles.gradientContainer}
      />

      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <HamBurgerIcon name="reorder-three" size={50} color={Colors.white} />
        </TouchableOpacity>
        <Text style={styles.screenTitle}>{title}</Text>
        <Image
          source={Images.UserImage}
          resizeMode="contain"
          style={styles.userImage}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  gradientContainer: {
    position: 'absolute',
    width: '100%',
    height: 100,
    marginTop: 0,
    zIndex: -1,
  },
  headerContainer: {
    width: '90%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignSelf: 'center',
    paddingTop: '6%',
    alignItems: 'center',
  },
  userImage: {
    height: 55,
    width: 55,
    borderRadius: 35,
    marginRight: '1%',
    borderColor: 'white',
    borderWidth: 3,
  },
  screenTitle: {
    color: 'white',
    fontSize: 23,
    fontWeight: 'bold',
  },
});

export default Header;
