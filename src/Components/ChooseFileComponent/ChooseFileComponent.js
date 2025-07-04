import React, {useState} from 'react';
import {View, TouchableOpacity, StyleSheet, Text} from 'react-native';
import AttachmentIcon from 'react-native-vector-icons/Entypo';
import DocumentPicker from 'react-native-document-picker';
import RNFS from 'react-native-fs';

const ModalDropdown = ({onFileSelect}) => {
  const [fileName, setFileName] = useState(null);

  const uploadFileOnPressHandler = async () => {
    try {
      const pickedFile = await DocumentPicker.pickSingle({
        type: [DocumentPicker.types.allFiles],
      });

      console.log('pickedFile', pickedFile);
      setFileName(pickedFile.name);

      const base64Data = await RNFS.readFile(pickedFile.uri, 'base64');
      const fileObject = {
        name: pickedFile.name,
        uri: pickedFile.uri,
        type: pickedFile.type,
        size: pickedFile.size,
        base64: base64Data,
      };

      if (onFileSelect) {
        onFileSelect(fileObject); // Send file to parent
      }
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
        console.log('User cancelled document picker');
      } else {
        console.log('Error:', err);
        throw err;
      }
    }
  };

  return (
    <View>
      <TouchableOpacity
        style={styles.AttachmentContainer}
        onPress={uploadFileOnPressHandler}>
        <AttachmentIcon
          style={{marginRight: 10}}
          name="attachment"
          size={24}
          color="#262163"
        />
        <Text style={styles.Text}>{fileName || 'Choose File'}</Text>
      </TouchableOpacity>
    </View>
  );
};
const styles = StyleSheet.create({
  AttachmentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  Text: {
    textAlign: 'right',
    fontWeight: '500',
    fontSize: 16,
    color: '#262163',
  },
});

export default ModalDropdown;
