import React from 'react';
import {View, Image, TouchableOpacity, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import HamBurgerIcon from 'react-native-vector-icons/dist/Ionicons';
import Images from '../../../assets/Images/Images';
import {Colors} from '../../../assets/Colors/colors';

const HeaderWithGradient = ({navigation}) => {
  return (
    <View>
      {/* Header */}
      <View style={styles.headerContainer}>
        <TouchableOpacity
          onPress={() => {
            navigation.openDrawer();
          }}>
          <HamBurgerIcon name="reorder-three" size={50} color={Colors.white} />
        </TouchableOpacity>
        <Image
          source={Images.UserImage}
          resizeMode="contain"
          style={styles.userImage}
        />
      </View>

      {/* Background Radious of Header */}
      <LinearGradient
        colors={[Colors.HeaderDarker, Colors.HeaderLight]}
        style={styles.headerGradient}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    width: '90%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignSelf: 'center',
    paddingTop: '6%',
  },
  userImage: {
    height: 68,
    width: 68,
    borderRadius: 45,
    marginRight: '1%',
    borderColor: Colors.white,
    borderWidth: 4,
    borderColor: Colors.white,
  },
  headerGradient: {
    position: 'absolute',
    width: '100%',
    height: 150,
    marginTop: 0,
    zIndex: -1,
  },
});

export default HeaderWithGradient;
