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
  const [modalVisiblePaymentMethod, setmodalVisiblePaymentMethod] =
    useState(false);

  const toggleModal = () => {
    setModalVisible(!modalVisible);
  };

  const toggleModalAccountHead = () => {
    setmodalVisibleAccountHead(!modalVisibleAccountHead);
  };

  const toggleModalPaymentMethod = () => {
    setmodalVisiblePaymentMethod(!modalVisiblePaymentMethod);
  };

  return (
    <SafeAreaView>
      <ScrollView>
        <GradientHeader
          title="Add Expense"
          onBackPress={() => {
            navigation.goBack();
          }}
        />

        <View style={styles.mainContentContainer}>
          {/* ================= ADD CUSTOMER Goes here */}

          <DropDownInput onPress={toggleModal} text="Customer" />

          {/* ======== Text under customer =========== */}
          <Text style={styles.AddCustomerText}>Add Customer</Text>

          {/* =============== Account Head goes here */}

          <DropDownInput onPress={toggleModalAccountHead} text="Account Head" />

          {/* ============ Payment Method goes here ========= */}
          <DropDownInput
            onPress={toggleModalPaymentMethod}
            text="Payment method"
          />

          {/* ============== Amount Input Goes here ========= */}

          <Input placeholder="Amount" />

          {/* =========== Description Input Goes here ======== */}

          <Input
            extraStyles={styles.DescriptionInputStyles}
            multiline={true}
            blurOnSubmit={true}
            numberOfLines={4}
            placeholder="Description"
          />

          {/* =========== Choose file goes here =========== */}
          <ChooseFile />

          {/* ========== Save button Goes here ======== */}

          <TouchableOpacity onPress={() => {}}>
            <Button title="Next" styles={styles.Button} />
          </TouchableOpacity>
        </View>

        {/* ============== Customer Modal ========================== */}
        <DropDownModal
          isVisible={modalVisible}
          toggleModal={toggleModal}
          title="Customer">
          {/* ================ Modal Search ============= */}
          <SearchBar />
          {/* =================== DropDown Options ================ */}
          <DropDownOptions listItem="Muhammad Adnan Tariq" />
          <DropDownOptions listItem="Rizwan Abbasi" />
        </DropDownModal>

        {/* ========================= Account Head Modal ==================== */}
        <DropDownModal
          isVisible={modalVisibleAccountHead}
          toggleModal={toggleModalAccountHead}
          title="Account Head">
          <DropDownOptions listItem="Rent" />
        </DropDownModal>

        {/* ========================= Payment Method modal ==================== */}
        <DropDownModal
          isVisible={modalVisiblePaymentMethod}
          toggleModal={toggleModalPaymentMethod}
          title="Payment Method">
          <DropDownOptions listItem="Cash" />
        </DropDownModal>
        {/* ================================================================== */}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  DescriptionInputStyles: {
    textAlignVertical: 'top',
    paddingVertical: 20,
    paddingHorizontal: 12,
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
