import React, {useState} from 'react';
import {
  View,
  TextInput,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Text,
} from 'react-native';
import {Colors} from '../../../assets/Colors/colors';
import InputField from '../InputField/InputField';

const DynamicInputModal = ({visible, onClose, onSave}) => {
  const [inputPlaceholder, setInputPlaceholder] = useState('');

  const handleSave = () => {
    onSave(inputPlaceholder);
    setInputPlaceholder('');
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View>
            <InputField
              placeholder="Enter title for new field"
              value={inputPlaceholder}
              onChangeText={text => setInputPlaceholder(text)}
              style={{width: '100%'}}
            />
          </View>
          <View style={styles.buttonsContainer}>
            <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.buttonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={[styles.buttonText, styles.saveButtonText]}>
                Save
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    paddingVertical: 30,
    paddingHorizontal: '15%',
    width: '80%',
    borderRadius: 10,
  },

  buttonsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  cancelButton: {
    marginRight: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  saveButton: {
    backgroundColor: Colors.black,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
  },
  buttonText: {
    color: Colors.black,
    fontSize: 16,
  },
  saveButtonText: {
    color: 'white',
  },
});

export default DynamicInputModal;
