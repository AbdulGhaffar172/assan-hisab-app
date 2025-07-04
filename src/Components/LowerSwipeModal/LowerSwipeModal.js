import React from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Dimensions,
} from 'react-native';
import Modal from 'react-native-modal';
import ShowIcon from 'react-native-vector-icons/dist/Entypo';
import BusinessCard from '../ChooseBusinessCard/ChooseBusinessCard';
import {Colors} from '../../../assets/Colors/colors';
const {height, width} = Dimensions.get('window');

const SwipeModal = ({isVisible, onBackdropPress, navigation}) => {
  return (
    <Modal
      isVisible={isVisible}
      style={styles.modalContainer}
      backdropColor="transparent"
      onBackdropPress={onBackdropPress}>
      {/* ================ swipe up container ============ */}
      <View style={styles.swipeUpContainer}>
        <TouchableOpacity onPress={onBackdropPress} style={styles.closeButton}>
          {/* ============ Line to close modal ============= */}
          <View style={styles.closeButtonLine} />
        </TouchableOpacity>

        {/* ======= Heading and Add Business Button */}
        <View style={styles.HeadingAndButtonContainer}>
          <Text style={styles.ModalHeadingText}>Choose a Business</Text>
          <TouchableOpacity
            onPress={() => {
              //navigation.navigate('AddBusiness');
            }}>
            <Text style={styles.Button}>Add Business</Text>
          </TouchableOpacity>
        </View>
        <View>
          <BusinessCard />
        </View>
      </View>
      {/* ================== Card goes here =============== */}
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    width: '100%',
    alignSelf: 'center',
  },
  swipeUpContainer: {
    backgroundColor: '#e0dede',
    height: height * 0.5,
    position: 'absolute',
    bottom: -18,
    width: '100%',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },

  closeButton: {
    alignSelf: 'center',
    marginTop: 8,
    zIndex: 1,
  },

  closeButtonLine: {
    marginTop: 10,
    height: 5,
    backgroundColor: Colors.blue,
    width: 100,
    borderRadius: 5,
  },

  HeadingAndButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: '7%',
    marginLeft: '9%',
    width: '80%',
    paddingBottom: '5%',
  },

  ModalHeadingText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#262163',
  },

  Button: {
    color: 'white',
    padding: 12,
    backgroundColor: Colors.checkDark,
    borderRadius: 2,
  },
});

export default SwipeModal;
