import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import Modal from 'react-native-modal';
import CloseIcon from 'react-native-vector-icons/dist/FontAwesome';
import {Colors} from '../../../assets/Colors/colors';
const {height, width} = Dimensions.get('window');

const ModalDropdown = ({isVisible, toggleModal, title, children}) => {
  return (
    <Modal isVisible={isVisible} style={styles.modalStyle}>
      <View style={styles.modalMainContainer}>
        <View style={styles.modalControls}>
          <Text style={styles.modalTitle}>{title}</Text>
          <TouchableOpacity onPress={toggleModal}>
            <CloseIcon name="close" color={Colors.blue} size={20} />
          </TouchableOpacity>
        </View>
        {children}
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalStyle: {
    width: '100%',
    alignSelf: 'center',
  },
  modalMainContainer: {
    backgroundColor: Colors.white,
    height: height * 0.5,
    position: 'absolute',
    bottom: 0,
    width: '100%',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  modalControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '54%',
    alignSelf: 'flex-end',
    marginRight: '8%',
    marginTop: '6%',
  },
  modalTitle: {
    fontWeight: 'bold',
    fontSize: 18,
    color: Colors.blue,
  },
});

export default ModalDropdown;
