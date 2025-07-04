import {View, StyleSheet, ScrollView, TouchableOpacity} from 'react-native';
import {React, useState, useRef} from 'react';
import {Colors} from '../../../assets/Colors/colors';
import Header from '../../Components/UserDashBoardHeader/UserDashBoardHeader';
import OpeningBalance from '../../Components/OpeningBalance/OpeningBalance';
import Chart from '../../Components/BarChart/BarChart';
import PayableReceivableCard from '../../Components/PayableRecieveableCard/PayableRecieveableCard';
import SwipeModal from '../../Components/LowerSwipeModal/LowerSwipeModal';

const UserDashBoard = ({navigation}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [isSwipeModalVisible, setSwipeModalVisible] = useState(false);

  const toggleSwipeModal = () => {
    setSwipeModalVisible(!isSwipeModalVisible);
  };

  const toggleModal = () => {
    setModalVisible(!modalVisible);
  };

  return (
    <View style={{height: '100%'}}>
      {/* ============ Header goes here ============== */}

      <Header navigation={navigation} />

      <ScrollView>
        {/* ============ Opening Balance goes here =========== */}
        <OpeningBalance />

        {/* ============ Payables and Recieveables goes here ============ */}

        <View style={styles.payablesAndReceivablesContainer}>
          <PayableReceivableCard title="Payable" backgroundColor="red" />
          <PayableReceivableCard title="Receivable" backgroundColor="green" />
        </View>

        {/* =========== CHART goes here =========== */}

        <Chart />
      </ScrollView>

      {/* ================ Lower swipe up modal =========== */}

      {/* Lower Swipe Modal */}
      <SwipeModal
        isVisible={isSwipeModalVisible}
        onBackdropPress={toggleSwipeModal}
      />

      {/* ========================================== */}

      {/* Lower Swipe Up Modal */}
      <TouchableOpacity
        onPress={toggleSwipeModal}
        style={styles.swipeUpContainer}>
        <View style={styles.swipeUpIndicator} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  payablesAndReceivablesContainer: {
    width: '90%',
    flexDirection: 'row',
    alignSelf: 'center',
    justifyContent: 'space-between',
  },

  SwipeUpContainer: {
    position: 'absolute',
    bottom: -10,
    zIndex: 4,
    alignSelf: 'center',
    width: '100%',
    height: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  SwipeUpContainer1: {
    position: 'absolute',
    bottom: -90,
    zIndex: 4,
    alignSelf: 'center',
  },

  HeadingContainer: {
    width: '90%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignSelf: 'center',
  },

  subHeading: {
    marginTop: '2%',
    fontSize: 18,
    color: '#262163',
  },

  HeadingText: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#262163',
  },

  openButton: {
    backgroundColor: '#f0f0f0',
    padding: 12,
    borderRadius: 8,
    elevation: 2,
  },

  bottomIndicator: {
    alignItems: 'center',
    marginTop: 4,
  },

  ModalContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#eeeeee',
  },

  HeadingAndButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: '12%',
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

  Card: {
    width: '90%',
    marginLeft: '5%',
    borderRadius: 6,
    padding: 18,
    backgroundColor: '#ffffff',
  },

  swipeUpContainer: {
    position: 'absolute',
    bottom: 1,
    zIndex: 4,
    height: 20,
    alignSelf: 'center',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  swipeUpIndicator: {
    position: 'absolute',
    height: 6,
    backgroundColor: Colors.blue,
    width: 100,
    borderRadius: 5,
  },
});

export default UserDashBoard;
