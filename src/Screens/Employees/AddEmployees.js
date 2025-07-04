import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  TextInput,
  ScrollView,
} from 'react-native';
import {React, useState, useRef} from 'react';
import BackArrowIcon from 'react-native-vector-icons/dist/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import {Colors} from '../../../assets/Colors/colors';
import Images from '../../../assets/Images/Images';
import SearchIcon from 'react-native-vector-icons/dist/FontAwesome';
import DropDownIcon from 'react-native-vector-icons/dist/AntDesign';
import AttachmentIcon from 'react-native-vector-icons/dist/Entypo';
import Closeicon from 'react-native-vector-icons/dist/FontAwesome';
import DownloadIcon from 'react-native-vector-icons/dist/FontAwesome';
import Btn from '../../Components/Button/Button';
import Modal from 'react-native-modal';
import ShowIcon from 'react-native-vector-icons/dist/Entypo';
import GradientHeader from '../../Components/Header/Header';
//import {ScrollView} from 'react-native-gesture-handler';
const {height, width} = Dimensions.get('window');

const AddEmployees = ({navigation}) => {
  //const {height, width} = Dimensions.get('window');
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
        {/* Reuse GradientHeader component */}
        <GradientHeader
          title="Add Employee"
          onBackPress={() => {
            navigation.goBack();
          }}
        />

        <View style={styles.mainContentContainer}>
          {/* ============== Name Input Goes here ========= */}

          <View style={styles.InputBar}>
            <TextInput style={{padding: 12}} placeholder="Employee Name" />
          </View>

          {/* ============== Phone number Input Goes here ========= */}

          <View style={styles.InputBar}>
            <TextInput style={{padding: 12}} placeholder="Phone number" />
          </View>

          {/* ============== Phone number Input Goes here ========= */}

          <View style={styles.InputBar}>
            <TextInput style={{padding: 12}} placeholder="Email" />
          </View>

          {/* ============== Phone number Input Goes here ========= */}

          <View style={styles.InputBar}>
            <TextInput style={{padding: 12}} placeholder="Address" />
          </View>

          {/* ================= ADD CUSTOMER Goes here */}
          <View style={styles.CustomerBar}>
            <Text style={styles.CatagoryTitle}>Select Department</Text>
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

          {/* ================= ADD CUSTOMER Goes here */}
          <View style={styles.CustomerBar}>
            <Text style={styles.CatagoryTitle}>Select Designation</Text>
            <TouchableOpacity
              onPress={() => {
                toggleModalAccountHead();
              }}>
              <DropDownIcon
                name="caretdown"
                size={18}
                color="#2b2b2b"></DropDownIcon>
            </TouchableOpacity>
          </View>

          {/* ========== Save button Goes here ======== */}

          <TouchableOpacity onPress={() => {}}>
            <Btn title="Save" styles={styles.Button} />
          </TouchableOpacity>
        </View>

        {/* ========================= MODAL 01 (Lower swipe modal) ==================== */}
        <Modal isVisible={modalVisible} style={styles.ModalStyle}>
          <View style={styles.ModalMainContainer}>
            <View style={styles.ModalControls}>
              <Text
                style={{fontWeight: 'bold', fontSize: 18, color: '#262163'}}>
                Department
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

            <View>
              <TouchableOpacity>
                <Text style={styles.ListItem}>React Native</Text>
              </TouchableOpacity>

              <TouchableOpacity>
                <Text style={styles.ListItem}>Laravel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        {/* ========================= MODAL 02 (Lower swipe modal) Account Head ==================== */}
        <Modal
          isVisible={modalVisibleAccountHead}
          style={styles.ModalStyleAccountHead}>
          <View style={styles.ModalMainContainerAccountHead}>
            <View style={styles.ModalControlsAccountHead}>
              <Text
                style={{fontWeight: 'bold', fontSize: 18, color: '#262163'}}>
                Designation
              </Text>
              <TouchableOpacity
                onPress={() => {
                  toggleModalAccountHead();
                }}>
                <Closeicon name="close" color="#262163" size={20}></Closeicon>
              </TouchableOpacity>
            </View>

            {/* ====================== List =============== */}

            <View>
              <TouchableOpacity>
                <Text style={styles.ListItemAccountHead}>Web</Text>
              </TouchableOpacity>

              <TouchableOpacity>
                <Text style={styles.ListItemAccountHead}>Mobile</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        {/* ========================= MODAL 03 (Lower swipe modal) Payment method ==================== */}
        <Modal
          isVisible={modalVisiblePaymentMethod}
          style={styles.ModalStylePaymentMethod}>
          <View style={styles.ModalMainContainerPaymentMethod}>
            <View style={styles.ModalControlsPaymentMethod}>
              <Text
                style={{fontWeight: 'bold', fontSize: 18, color: '#262163'}}>
                Payment Method
              </Text>
              <TouchableOpacity
                onPress={() => {
                  toggleModalPaymentMethod();
                }}>
                <Closeicon name="close" color="#262163" size={20}></Closeicon>
              </TouchableOpacity>
            </View>

            {/* ====================== List =============== */}

            <View>
              <TouchableOpacity>
                <Text style={styles.ListItemPaymentMethod}>Cash</Text>
              </TouchableOpacity>

              <TouchableOpacity>
                <Text style={styles.ListItemPaymentMethod}>Bank</Text>
              </TouchableOpacity>

              <TouchableOpacity>
                <Text style={styles.ListItemPaymentMethod}>Pettycash</Text>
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
    width: '66%',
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
    marginTop: '10%',
    width: '90%',
    alignSelf: 'center',
  },

  CustomerBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
    marginTop: '1%',
    paddingVertical: '3.2%',
    paddingHorizontal: '16%',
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

  // ================ Modal 2 styles

  ModalMainContainerAccountHead: {
    backgroundColor: '#ffffff',
    height: height * 0.5,
    position: 'absolute',
    bottom: 0,
    width: '100%',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },

  ModalStyleAccountHead: {
    width: '100%',
    alignSelf: 'center',
  },

  ModalControlsAccountHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '58%',
    alignSelf: 'flex-end',
    marginRight: '8%',
    marginVertical: '6%',
  },

  SearchBoxcontainerAccountHead: {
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

  ListItemAccountHead: {
    paddingHorizontal: '5%',
    paddingVertical: '4%',
    borderTopWidth: 1,
    borderTopColor: '#dbdbdb',
  },

  // ================ Modal 3 styles

  ModalMainContainerPaymentMethod: {
    backgroundColor: '#ffffff',
    height: height * 0.5,
    position: 'absolute',
    bottom: 0,
    width: '100%',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },

  ModalStylePaymentMethod: {
    width: '100%',
    alignSelf: 'center',
  },

  ModalControlsPaymentMethod: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '58%',
    alignSelf: 'flex-end',
    marginRight: '8%',
    marginVertical: '6%',
  },

  SearchBoxcontainerPaymentMethod: {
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

  ListItemPaymentMethod: {
    paddingHorizontal: '5%',
    paddingVertical: '4%',
    borderTopWidth: 1,
    borderTopColor: '#dbdbdb',
  },
});

export default AddEmployees;
