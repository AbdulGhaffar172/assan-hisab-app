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
import Button from '../../Components/Button/Button';
import {Colors} from '../../../assets/Colors/colors';
import Images from '../../../assets/Images/Images';
import InputField from '../../Components/InputField/InputField';
import DynamicInputModal from '../../Components/DynamicInputModal/DynamicInputModal';
import {useNavigation} from '@react-navigation/native';

const AddBusiness = () => {
  const navigation = useNavigation();

  const [showModal, setShowModal] = useState(false);
  const [inputFields, setInputFields] = useState([
    {id: '1', placeholder: 'Select Account', value: ''},
    {id: '2', placeholder: 'Account Number', value: ''},
    {id: '3', placeholder: 'Alias', value: ''},
  ]);

  const toggleModal = () => {
    setShowModal(!showModal);
  };

  const handleInputChange = (text, id) => {
    const updatedFields = inputFields.map(field =>
      field.id === id ? {...field, value: text} : field,
    );
    setInputFields(updatedFields);
  };

  const handleAddInput = newPlaceholder => {
    const newInputFields = [
      ...inputFields,
      {id: `${inputFields.length + 1}`, placeholder: newPlaceholder, value: ''},
    ];
    setInputFields(newInputFields);
    toggleModal();
  };

  const handleNextPress = () => {
    const isAnyFieldEmpty = inputFields.some(
      field => field.value.trim() === '',
    );

    if (isAnyFieldEmpty) {
      alert('Please fill out all fields.');
      return;
    }

    navigation.navigate('AccountEstablished');
  };

  return (
    <View style={styles.MainContainer}>
      <ImageBackground
        source={Images.RegisterBackgroundImage}
        style={{width: '100%', height: '100%'}}
        resizeMode="cover">
        {/* =========== BACK ARROW =============== */}
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowleftIcon
            style={styles.Icons}
            name="arrow-back"
            color={Colors.black}
            size={25}
          />
        </TouchableOpacity>

        {/* ========== PAGE TITLE ============ */}
        <Text style={styles.TitleText}>Bank Account</Text>

        {/* ================ Input Fields ================= */}
        {inputFields.map(field => (
          <InputField
            key={field.id}
            placeholder={field.placeholder}
            value={field.value}
            onChangeText={text => handleInputChange(text, field.id)}
          />
        ))}

        {/* ========== ADD MORE FIELD ============ */}
        <TouchableOpacity
          style={styles.AddmoreButtonContainer}
          onPress={toggleModal}>
          <PlusIcon name="plus" color={Colors.black} size={25} />
          <Text style={styles.AddmoreText}>Add more</Text>
        </TouchableOpacity>

        {/* ========== NEXT BUTTON ======= */}
        <View style={styles.NextButton}>
          <Button title="Next" styles={styles.Button} onPress={handleNextPress} />
        </View>
      </ImageBackground>

      {/* Dynamic Input Modal */}
      <DynamicInputModal
        visible={showModal}
        onClose={toggleModal}
        onSave={handleAddInput}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  MainContainer: {
    flex: 1,
    backgroundColor: 'green',
  },

  AddmoreText: {
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: '4%',
    color:'black'
  },

  Button: {
    paddingVertical: '3.2%',
    paddingHorizontal: '16%',
    backgroundColor: Colors.black,
  },

  BackArrowContainer: {
    marginTop: '10%',
    marginLeft: '10%',
  },

  InputfieldsMainContainer: {
    alignItems: 'center',
  },

  TitleText: {
    color: '#394b8d',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: '3%',
    marginBottom: '15%',
  },

  NextButton: {
    alignItems: 'center',
    marginTop: '5%',
  },

  Icons: {
    marginLeft: '10%',
    marginTop: '10%',
  },

  AddmoreButtonContainer: {
    flexDirection: 'row',
    marginLeft: '15%',
    alignItems: 'center',
  },
});

export default AddBusiness;
