import React, {useState} from 'react';
import {
  Text,
  View,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';
import ArrowleftIcon from 'react-native-vector-icons/dist/Ionicons';
import {SafeAreaView} from 'react-native-safe-area-context';
import PlusIcon from 'react-native-vector-icons/dist/AntDesign';
import Button from '../Components/Button/Button';
import {Colors} from '../../assets/Colors/colors';
import Images from '../../assets/Images/Images';
import InputField from '../Components/InputField/InputField';
import {useNavigation} from '@react-navigation/native';
import DynamicInputModal from '../Components/DynamicInputModal/DynamicInputModal'; // Import the new modal component

const AddBusiness = () => {
  const navigation = useNavigation();
  const [showModal, setShowModal] = useState(false);
  const [inputFields, setInputFields] = useState([
    {id: '1', placeholder: 'Select Account'},
    {id: '2', placeholder: 'Account Number'},
    {id: '3', placeholder: 'Alias'},
  ]);

  const toggleModal = () => {
    setShowModal(!showModal);
  };

  const handleAddInput = newPlaceholder => {
    const newInputFields = [
      ...inputFields,
      {id: `${inputFields.length + 1}`, placeholder: newPlaceholder},
    ];
    setInputFields(newInputFields);
    toggleModal();
  };

  const handleDeleteInput = id => {
    const newInputFields = inputFields.filter(field => field.id !== id);
    setInputFields(newInputFields);
  };

  return (
    <SafeAreaView>
      <View>
        <ImageBackground
          source={Images.RegisterBackgroundImage}
          style={{width: '100%', height: '100%'}}
          resizeMode="cover">
          {/* =========== BACK ARROW =============== */}
          <View style={styles.BackArrowContainer}>
            <TouchableOpacity onPress={() => {}}>
              <ArrowleftIcon
                style={styles.Icons}
                name="arrow-back"
                color={Colors.black}
                size={25}></ArrowleftIcon>
            </TouchableOpacity>
            {/* ========== PAGE TITLE ============ */}
            <View style={styles.TitleContainer}>
              <Text style={styles.TitleText}>Bank Acount</Text>
            </View>
          </View>

          {/* ================ Input Fields ================= */}
          {inputFields.map(field => (
            <InputField key={field.id} placeholder={field.placeholder} />
          ))}

          {/* Add more button */}
          <TouchableOpacity
            style={styles.AddmoreButtonContainer}
            onPress={() => toggleModal()}>
            <PlusIcon name="plus" color={Colors.black} size={25}></PlusIcon>
            <Text style={styles.AddmoreText}>Add more</Text>
          </TouchableOpacity>

          {/* NEXT BUTTON */}
          <View style={styles.VerifyButtonContainer}>
            <Button
              title="Next"
              styles={styles.Button}
              onPress={() => {
                navigation.navigate('AccountEstablished');
              }}
            />
          </View>
          <View style={styles.LowerDotsContainer}></View>
        </ImageBackground>
        {/* Dynamic Input Modal */}
        <DynamicInputModal
          visible={showModal}
          onClose={toggleModal}
          onSave={handleAddInput}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  Button: {
    paddingVertical: '3.2%',
    paddingHorizontal: '16%',
    backgroundColor: Colors.black,
  },

  BackArrowContainer: {
    marginTop: '20%',
    marginLeft: '10%',
  },

  TitleContainer: {
    marginTop: '3%',
    marginBottom: '18%',
    marginLeft: '25%',
  },

  InputfieldsMainContainer: {
    alignItems: 'center',
  },

  TitleText: {
    color: '#394b8d',
    fontSize: 22,
    fontWeight: 'bold',
  },

  OPTmainContainer: {
    alignSelf: 'center',
  },

  OPTinputGroupContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },

  VerifyButtonContainer: {
    marginTop: '7%',
    alignItems: 'center',
  },

  InputContainer: {
    width: '70%',
    marginBottom: 30,
  },

  InputGroup: {
    flexDirection: 'row',
    paddingLeft: '3%',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },

  DescriptionInput: {
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingBottom: '15%',
    paddingLeft: '3%',
  },

  DescriptionInputContainer: {
    width: '70%',
    alignSelf: 'center',
  },

  Icons: {
    backgroundColor: 'black',
    padding: 10,
  },
});

export default AddBusiness;
