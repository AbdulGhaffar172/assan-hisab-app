import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  TextInput,
  Button,
  ScrollView,
} from 'react-native';
import {React, useState, useRef} from 'react';
import BackArrowIcon from 'react-native-vector-icons/dist/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import {Colors} from '../../../assets/Colors/colors';
import Images from '../../../assets/Images/Images';
import SearchIcon from 'react-native-vector-icons/dist/FontAwesome';
import DropDownIcon from 'react-native-vector-icons/dist/AntDesign';
import CalanderIcon from 'react-native-vector-icons/dist/FontAwesome5';
import AttachmentIcon from 'react-native-vector-icons/dist/Entypo';
import Closeicon from 'react-native-vector-icons/dist/FontAwesome';
import DownloadIcon from 'react-native-vector-icons/dist/FontAwesome';
import Btn from '../../Components/Button/Button';
import Modal from 'react-native-modal';
import ShowIcon from 'react-native-vector-icons/dist/Entypo';
import DateTimePicker from '@react-native-community/datetimepicker';
//import {ScrollView} from 'react-native-gesture-handler';
const {height, width} = Dimensions.get('window');

const AddExpense = ({navigation}) => {
  // ===================== STATES FOR DATE PICKING ====================
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const minimumDate = new Date();

  const onDateChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShowPicker(Platform.OS === 'ios');
    setDate(currentDate);

    //console.log('Selected Date:', currentDate);
  };

  const showDatepicker = () => {
    setShowPicker(true);
  };

  //const {height, width} = Dimensions.get('window');
  const [modalVisible, setModalVisible] = useState(false);

  const toggleModal = () => {
    setModalVisible(!modalVisible);
  };

  return (
    <SafeAreaView>
      <ScrollView>
        <View style={styles.HeaderContainer}>
          <TouchableOpacity
            onPress={() => {
              navigation.goBack();
            }}>
            <BackArrowIcon
              style={{marginLeft: '20%'}}
              name="arrow-back"
              size={30}
              color={Colors.white}></BackArrowIcon>
          </TouchableOpacity>
          <Text style={styles.ScreenTitle}>Generate Invoice</Text>
        </View>

        {/* ====== Background Radious of Header goes here ======== */}
        <LinearGradient
          colors={[Colors.HeaderDark, Colors.HeaderLight]}
          style={{
            position: 'absolute',
            width: '100%',
            height: 100,
            marginTop: 0,
            zIndex: -1,
          }}></LinearGradient>

        <View style={styles.mainContentContainer}>
          {/* ================= ADD CUSTOMER Goes here */}
          <View style={styles.CustomerBar}>
            <Text style={styles.CatagoryTitle}>Customer</Text>
            <TouchableOpacity
              onPress={() => {
                toggleModal();
              }}>
              <DropDownIcon
                name="caretdown"
                size={18}
                color="#2b2b2b"></DropDownIcon>
            </TouchableOpacity>
          </View>

          {/* =============== Account Head goes here */}
          <View style={styles.CustomerBar}>
            <Text style={styles.CatagoryTitle}>Due Date</Text>
            <TouchableOpacity
              onPress={() => {
                showDatepicker();
              }}>
              <CalanderIcon
                name="calendar-alt"
                size={30}
                color="#262163"></CalanderIcon>
            </TouchableOpacity>
          </View>

          {showPicker && (
            <DateTimePicker
              value={date}
              mode="date"
              display="default"
              onChange={onDateChange}
              minimumDate={minimumDate}
            />
          )}

          {/* ========== Save button Goes here ======== */}

          <TouchableOpacity
            onPress={() => {
              navigation.navigate('GenerateInvoiceAddItem');
            }}>
            <Btn title="Next" styles={styles.Button} />
          </TouchableOpacity>
        </View>

        {/* ========================= MODAL 01 (Lower swipe modal) ==================== */}
        <Modal isVisible={modalVisible} style={styles.ModalStyle}>
          <View style={styles.ModalMainContainer}>
            <View style={styles.ModalControls}>
              <Text
                style={{fontWeight: 'bold', fontSize: 18, color: '#262163'}}>
                Customer
              </Text>
              <TouchableOpacity
                onPress={() => {
                  toggleModal();
                }}>
                <Closeicon name="close" color="#262163" size={20}></Closeicon>
              </TouchableOpacity>
            </View>

            {/* ======= Empty View for border ========= */}
            <View
              style={{
                borderBottomWidth: 1,
                borderBottomColor: '#bebebe',
                marginTop: '5%',
                opacity: 0.5,
              }}></View>

            {/* ============= Modal Search box ============ */}
            <View style={styles.SearchBoxcontainer}>
              <TextInput placeholder="search" />
              <TouchableOpacity>
                <SearchIcon name="search" size={20}></SearchIcon>
              </TouchableOpacity>
            </View>

            <View>
              <TouchableOpacity>
                <Text style={styles.ListItem}>Muhammad Adnan Tariq</Text>
              </TouchableOpacity>

              <TouchableOpacity>
                <Text style={styles.ListItem}>Muhammad Rizwan</Text>
              </TouchableOpacity>

              <TouchableOpacity>
                <Text style={styles.ListItem}>Nouman Shafique</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        {/* ================================================================== */}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  HeaderContainer: {
    width: '70%',
    flexDirection: 'row',
    marginTop: '9%',
    justifyContent: 'space-between',
  },

  ScreenTitle: {
    color: 'white',
    fontSize: 23,
    fontWeight: 'bold',
  },

  PaymentHeadings: {
    marginTop: '15%',
    alignItems: 'center',
    marginVertical: '10%',
  },

  Headings: {
    fontWeight: 'bold',
    marginRight: 18,
  },

  DetailsContainer: {
    backgroundColor: 'white',
    width: '80%',
    justifyContent: 'center',
    alignSelf: 'center',
    padding: 10,
    borderRadius: 18,
  },

  DetailsInnerContainer: {
    flexDirection: 'row',
    marginVertical: 10,
  },
  IconsContainer: {
    width: '40%',
    alignSelf: 'center',
    flexDirection: 'row',
    marginVertical: '10%',
    justifyContent: 'space-between',
  },
  mainContentContainer: {
    marginTop: '20%',
    width: '90%',
    alignSelf: 'center',
  },

  CustomerBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,

    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },

  InputBar: {
    backgroundColor: Colors.white,
    borderRadius: 10,
    marginBottom: 15,

    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },

  CatagoryTitle: {
    fontWeight: '400',
    fontSize: 16,
  },

  AttachmentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  Button: {
    marginTop: '6%',
    paddingVertical: '3.2%',
    backgroundColor: Colors.blue,
  },

  SwipeUpContainer1: {
    position: 'absolute',
    bottom: -90,
    zIndex: 4,
    alignSelf: 'center',
  },

  //   ====================== Modal 1 Styles ==============

  ModalMainContainer: {
    backgroundColor: '#ffffff',
    height: height * 0.5,
    position: 'absolute',
    bottom: 0,
    width: '100%',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },

  ModalStyle: {
    width: '100%',
    alignSelf: 'center',
  },

  ModalControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '54%',
    alignSelf: 'flex-end',
    marginRight: '8%',
    marginTop: '6%',
  },

  SearchBoxcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    backgroundColor: '#f1f1f1',
    borderRadius: 8,
    marginTop: '2%',
    opacity: 0.7,
    width: '90%',
  },

  ListItem: {
    paddingHorizontal: '5%',
    paddingVertical: '4%',
    borderBottomWidth: 1,
    borderBottomColor: '#dbdbdb',
  },
});

export default AddExpense;
