import {React, useState, useRef} from 'react';
import {
  Text,
  View,
  Image,
  StyleSheet,
  TextInput,
  ScrollView,
  Button,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import PlusIcon from 'react-native-vector-icons/dist/AntDesign';
import MinusIcon from 'react-native-vector-icons/dist/AntDesign';
import Btn from '../Components/Button/Button';
import {Colors} from '../../assets/Colors/colors';
import Modal from 'react-native-modal';
import CheckBox from '@react-native-community/checkbox';
import {useNavigation} from '@react-navigation/native';
const Expense = () => {
  const navigation = useNavigation();
  const [isModalVisible, setModalVisible] = useState(false);

  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const [isSelected, setisSelected] = useState(false);

  {
    /* ============ STATES FOR DYNAMIC VALUES STORING ====================*/
  }

  // this will be attached with each input onChangeText
  const [textValue, setTextValue] = useState('');

  // our number of inputs, we can add the length or decrease the length
  const [numInputs, setNumInputs] = useState(1);

  // CheckBox checked or not checked state
  const [checked, setChecked] = useState(false);

  // all our input fields are tracked with this array
  const refInputs = useRef([textValue]);
  console.log(refInputs);
  //Setting the Text label value
  const [Label, setLabel] = useState('');

  {
    /* ============ FUNCTIONS TO SET VALUE FRO CHECKBOX LABEL ====================*/
  }

  const setInputValue = (index, value) => {
    // first, we are storing input value to refInputs array to track them
    const inputs = refInputs.current;
    inputs[index] = value;
    // we are also setting the text value to the input field onChangeText
    setTextValue(value);
  };

  {
    /* ============ FUNCTIONS ADD NEW CHECKBOX WHEN +Add new item PRESSED ====================*/
  }
  const addCheckBox = () => {
    // add a new element in our refInputs array
    refInputs.current.push(Label);
    // increase the number of CheckBoxes
    setNumInputs(value => value + 1);
  };

  {
    /* ============ REMOVE CHECKBOX WHEN - Icon pressed PRESSED ====================*/
  }

  const removeInput = i => {
    // remove from the array by index value
    refInputs.current.splice(i, 1)[0];
    // decrease the number of inputs
    setNumInputs(value => value - 1);
  };

  // ================ ARRAY AND LOOP OF JSX COMPONENTS ===============

  const inputs = [];
  for (let i = 1; i < numInputs; i++) {
    inputs.push(
      <View key={i} style={{flexDirection: 'row', alignItems: 'center'}}>
        <CheckBox value={checked} onValueChange={setChecked} tintColor={{true: 'gray', false: 'black'}}></CheckBox>
        <Text style={styles.TextStyles}>{refInputs.current[i]}</Text>
      </View>,
    );
  }

  return (
    <View style={styles.IncomeContainer}>
      {/* ============ Add component ================ */}

      {/* =============== ADD ITEM BUTTON ============ */}
      <ScrollView style={{marginTop: '10%'}}>
        <View style={styles.CheckBoxesContainer}>
          <CheckBox value={isSelected} onValueChange={setisSelected}  
           tintColors={{ true: 'gray', false: 'black' }}/>
          <Text style={styles.TextStyles}>Salary</Text>
        </View>
        {inputs}
        <TouchableOpacity
          style={styles.AddmoreButtonContainer}
          onPress={() => {
            toggleModal();
          }}>
          <PlusIcon name="plus" color={Colors.black} size={25}></PlusIcon>
          <Text style={styles.AddmoreTextStyles}>Add more</Text>
        </TouchableOpacity>

        {/* ========== NEXT BUTTON ============== */}
        <View style={styles.ButtonContainer}>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('BankAccount');
            }}>
            <Btn title="Next" styles={styles.Button} />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* ============== MODAL ================= */}

      <Modal isVisible={isModalVisible} transparent={true}>
        <View style={styles.ModalmainContainer}>
          <View style={styles.InputContainer}>
            <TextInput
              style={{padding: '5%', marginLeft: '3%', color: 'white'}}
              placeholderTextColor="white"
              placeholder="Enter the item you want to enter"
              onChangeText={value => {
                setInputValue(value);
                setLabel(value);
              }}></TextInput>
          </View>
          <View style={styles.ButtonStyles}>
            <TouchableOpacity
              onPress={() => {
                toggleModal();
                addCheckBox();
              }}>
              <Btn title="Add new item" styles={styles.Button} />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  IncomeContainer: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: 'transparent',
  },

  CheckBoxesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  Button: {
    paddingVertical: '3.2%',
    paddingHorizontal: '16%',
    backgroundColor: Colors.black,
  },

  CheckBoxesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  AddmoreButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: '4%',

  },

  TextStyles: {
    fontWeight: 'bold',
    marginLeft: '1%',
    color:'black'
  },
  AddmoreTextStyles: {
    fontWeight: 'bold',
    marginLeft: '3%',
    color:'black'
  },

  ButtonContainer: {
    marginTop: '8%',
    alignSelf: 'center',
  },

  ModalmainContainer: {
    height: '40%',
    width: '100%',
    backgroundColor: '#394b8d',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '-25%',
    borderRadius: 4,
  },

  ButtonStyles: {
    padding: 10,
    marginTop: 10,
  },
  Btn: {
    padding: '5%',
  },

  ModalbuttonContainer: {
    padding: '2%',
    backgroundColor: 'black',
    width: '30%',
    alignSelf: 'center',
    marginTop: '4%',
    borderRadius: 5,
  },

  ButtonLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
    paddingHorizontal: '15%',
    paddingVertical: '4%',
    textAlign: 'center',
    elevation: 3,
    zIndex: 10,
  },

  InputContainer: {
    width: '70%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
});

export default Expense;
