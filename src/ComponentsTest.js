import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ScrollView,
} from 'react-native';
import {React, useState, useRef} from 'react';
import BackArrowIcon from 'react-native-vector-icons/dist/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import {Colors} from '../../../assets/Colors/colors';

const TransactionDetails = ({navigation}) => {
  const [modalVisible, setModalVisible] = useState(false);
  useState(false);

  const toggleModal = () => {
    setModalVisible(!modalVisible);
  };

  return (
    <SafeAreaView>
      <ScrollView>
        <View style={styles.HeaderContainer}>
          <TouchableOpacity
            onPress={() => {
              navigation.goBack();
            }}>
            <BackArrowIcon
              style={{marginLeft: '20%'}}
              name="arrow-back"
              size={30}
              color={Colors.white}></BackArrowIcon>
          </TouchableOpacity>
          <Text style={styles.ScreenTitle}>Generate Invoice</Text>
        </View>

        {/* ====== Background Radious of Header goes here ======== */}
        <LinearGradient
          colors={[Colors.HeaderDark, Colors.HeaderLight]}
          style={styles.GradientStyles}></LinearGradient>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  HeaderContainer: {
    width: '66%',
    flexDirection: 'row',
    marginTop: '9%',
    justifyContent: 'space-between',
  },

  GradientStyles: {
    position: 'absolute',
    width: '100%',
    height: 100,
    marginTop: 0,
    zIndex: -1,
  },

  ScreenTitle: {
    color: 'white',
    fontSize: 23,
    fontWeight: 'bold',
  },

  mainContentContainer: {
    marginTop: '50%',
    alignSelf: 'center',
  },
});

export default TransactionDetails;
