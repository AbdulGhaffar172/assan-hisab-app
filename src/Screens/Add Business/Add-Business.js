import React,{useState} from 'react';
import {
  Text,
  View,
  StyleSheet,
  TextInput,
  ImageBackground,
  SafeAreaView,
  Alert
} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';
import Button from '../../Components/Button/Button';
import {Colors} from '../../../assets/Colors/colors';
import Images from '../../../assets/Images/Images';
import {useNavigation} from '@react-navigation/native';
import InputField from '../../Components/InputField/InputField';
import ArrowleftIcon from 'react-native-vector-icons/dist/Ionicons';
const AddBusiness = () => {
  const [BusinessName, setBusinessName] = useState('');
  const [PreFix, setPreFix] = useState('');
  const [Description, setDescription] = useState('');
  const navigation = useNavigation();
  return (
    <SafeAreaView>
      <View>
        <ImageBackground
          source={Images.RegisterBackgroundImage}
          style={{width: '100%', height: '100%'}}
          resizeMode="cover">
          {/* =========== BACK ARROW =============== */}
          <View style={styles.BackArrowContainer}>
            <View>
            <TouchableOpacity
              onPress={() => {
                navigation.goBack();
              }}>
              <ArrowleftIcon
                style={styles.Icons}
                name="arrow-back"
                color={Colors.black}
                size={25}></ArrowleftIcon>
            </TouchableOpacity>
            </View>
           
            {/* ========== PAGE TITLE ============ */}
            <View style={styles.TitleContainer}>
              <Text style={styles.TitleText}>Add Business</Text>
            </View>
          </View>

          {/* ============ BUSINESS NAME ========= */}
          <InputField placeholder="Business Name"  value={BusinessName}
           onChangeText={(BusinessName) => {
            setBusinessName(BusinessName);
          }}/>

          {/* ========== PRE FIX =========== */}
          <InputField placeholder="Pre Fix" value={PreFix}
           onChangeText={(PreFix) =>{
            setPreFix(PreFix);
          }}
          />

          {/* ========== DESCRIPTION =========== */}
          <InputField
            placeholder="Description"
            cursorColor={Colors.white}
            multiline={true}
            numberOfLines={4}
            textAlignVertical="top"
            value={Description}
            onChangeText={(Description) => {
              setDescription(Description);
            }}
          />

          {/* ========== NEXT BUTTON ======= */}
          <View style={styles.VerifyButtonContainer}>
            <TouchableOpacity
              onPress={() => {
                if(!BusinessName || !PreFix || !Description){
                  Alert.alert('Please fill all the fields');
                } else {
                  navigation.navigate('BankAccount');
                }
                
              }}>
              <Button title="Next" styles={styles.Button} />
            </TouchableOpacity>
          </View>
        </ImageBackground>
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
    // marginTop: '20%',
    // marginLeft: '10%',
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
    // backgroundColor: 'black',
    padding: 10,
  },
});

export default AddBusiness;
