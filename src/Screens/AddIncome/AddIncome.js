import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ScrollView,
} from 'react-native';
import {Colors} from '../../../assets/Colors/colors';
import Button from '../../Components/Button/Button';
import GradientHeader from '../../Components/Header/Header';
import DropDownInput from '../../Components/DropDownInput/DropDownInput';
import SearchBar from '../../Components/ModalSearchBar/ModalSearchBar';
import ChooseFile from '../../Components/ChooseFileComponent/ChooseFileComponent';
import DropDownOptions from '../../Components/DropDownOptions/DropDownOptions';
import DropDownModal from '../../Components/DropDownInputModal/DropDownInputModal';
import Input from '../../Components/BarInputForBottomScreens/BarInputForBottomScreens';

const {height, width} = Dimensions.get('window');

const TransactionDetails = ({navigation}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisibleAccountHead, setmodalVisibleAccountHead] = useState(false);
  const [modalVisiblePaymentMethod, setmodalVisiblePaymentMethod] = useState(false);

  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [selectedAccountHead, setSelectedAccountHead] = useState('');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [fileName, setFileName] = useState('');

  const handleSave = () => {
    const data = {
      customer: selectedCustomer,
      accountHead: selectedAccountHead,
      paymentMethod: selectedPaymentMethod,
      amount,
      description,
      fileName,
    };
    console.log('Saved Data:', data);
    navigation.navigate('Income',{
      customer: selectedCustomer,
      accountHead: selectedAccountHead,
      paymentMethod: selectedPaymentMethod,
      amount,
      description,
      // fileName,
    });
  };

  return (
    <SafeAreaView style={{flex: 1}}>
      <ScrollView>
        <GradientHeader title="Add Income" onBackPress={() => navigation.goBack()} />

        <View style={styles.mainContentContainer}>
          {/* Customer Dropdown */}
          <DropDownInput
            onPress={() => setModalVisible(true)}
            text={selectedCustomer || 'Customer'}
          />
          <Text style={styles.AddCustomerText}>Add Customer</Text>

          {/* Account Head Dropdown */}
          <DropDownInput
            onPress={() => setmodalVisibleAccountHead(true)}
            text={selectedAccountHead || 'Account Head'}
          />

          {/* Payment Method Dropdown */}
          <DropDownInput
            onPress={() => setmodalVisiblePaymentMethod(true)}
            text={selectedPaymentMethod || 'Payment Method'}
          />

          {/* Amount Input */}
          <Input
            numberOfLines={1}
            placeholder="Amount"
            placeholderTextColor={Colors.black}
            keyboardType="numeric"
            extraStyles={styles.DesccriptionInputStyles}
            value={amount}
            onChangeText={setAmount}
          />

          {/* Description Input */}
          <Input
            extraStyles={styles.DesccriptionInputStyles}
            multiline
            numberOfLines={4}
            placeholder="Description"
            placeholderTextColor={Colors.black}
            value={description}
            onChangeText={setDescription}
          />

          {/* File Picker */}
          <ChooseFile onFileSelect={(name) => setFileName(name)} />

          {/* Save Button */}
          <TouchableOpacity onPress={handleSave}>
            <Button title="Save" styles={styles.Button} />
          </TouchableOpacity>
        </View>

        {/* Customer Modal */}
        <DropDownModal
          isVisible={modalVisible}
          toggleModal={() => setModalVisible(false)}
          title="Customer">
          <SearchBar />
          <DropDownOptions
            listItem="Muhammad Adnan Tariq"
            onPress={() => {
              setSelectedCustomer('Muhammad Adnan Tariq');
              setModalVisible(false);
            }}
          />
          <DropDownOptions
            listItem="Rizwan Abbasi"
            onPress={() => {
              setSelectedCustomer('Rizwan Abbasi');
              setModalVisible(false);
            }}
          />
        </DropDownModal>

        {/* Account Head Modal */}
        <DropDownModal
          isVisible={modalVisibleAccountHead}
          toggleModal={() => setmodalVisibleAccountHead(false)}
          title="Account Head">
          <DropDownOptions
            listItem="Rent"
            onPress={() => {
              setSelectedAccountHead('Rent');
              setmodalVisibleAccountHead(false);
            }}
          />
        </DropDownModal>

        {/* Payment Method Modal */}
        <DropDownModal
          isVisible={modalVisiblePaymentMethod}
          toggleModal={() => setmodalVisiblePaymentMethod(false)}
          title="Payment Method">
          <DropDownOptions
            listItem="Cash"
            onPress={() => {
              setSelectedPaymentMethod('Cash');
              setmodalVisiblePaymentMethod(false);
            }}
          />
        </DropDownModal>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  DesccriptionInputStyles: {
    textAlignVertical: 'top',
    paddingVertical: 20,
    paddingHorizontal: 12,
    color:'black'
  },

  AddCustomerText: {
    textAlign: 'right',
    marginBottom: 10,
    fontWeight: 'bold',
    fontSize: 16,
    color: '#262163',
  },

  mainContentContainer: {
    marginTop: '7%',
    width: '90%',
    alignSelf: 'center',
  },

  Button: {
    marginTop: '6%',
    paddingVertical: '3.2%',
    paddingHorizontal: '16%',
    backgroundColor: Colors.blue,
  },
});

export default TransactionDetails;
