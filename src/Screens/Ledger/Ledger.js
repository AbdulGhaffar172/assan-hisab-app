import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Dimensions,
} from 'react-native';
import GradientHeader from '../../Components/Header/Header';
import Button from '../../Components/CustomeButton/CustomButton';
import {Colors} from '../../../assets/Colors/colors';
import DateTimePicker from '@react-native-community/datetimepicker';
import CalanderIcon from 'react-native-vector-icons/dist/FontAwesome5';
import SearchIcon from 'react-native-vector-icons/dist/FontAwesome';
import Modal from 'react-native-modal';
import Closeicon from 'react-native-vector-icons/dist/FontAwesome';
import DropDownIcon from 'react-native-vector-icons/dist/AntDesign';
import EditIcon from 'react-native-vector-icons/dist/FontAwesome5';
import PrintIcon from 'react-native-vector-icons/dist/AntDesign';
import ShareIcon from 'react-native-vector-icons/dist/Fontisto';
import DownloadIcon from 'react-native-vector-icons/dist/FontAwesome';
import DropDownModal from '../../Components/DropDownInputModal/DropDownInputModal';
import DropDownInput from '../../Components/DropDownInput/DropDownInput';
import SearchBar from '../../Components/ModalSearchBar/ModalSearchBar';
import DropDownOptions from '../../Components/DropDownOptions/DropDownOptions';
import {DataTable} from 'react-native-paper';

const {height, width} = Dimensions.get('window');

const Ledger = ({navigation}) => {
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);

  const [dateTo, setDateTo] = useState(new Date());
  const [showPickerTo, setShowPickerTo] = useState(false);

  const [modalVisible, setModalVisible] = useState(false);

  const toggleModal = () => {
    setModalVisible(!modalVisible);
  };

  const onDateChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShowPicker(Platform.OS === 'ios');
    setDate(currentDate);
  };

  const onDateChangeTo = (event, selectedDate) => {
    const currentDate = selectedDate || dateTo;
    setShowPickerTo(Platform.OS === 'ios');
    setDateTo(currentDate);
  };

  const showDatepicker = () => {
    setShowPicker(true);
  };

  const showDatepickerTo = () => {
    setShowPickerTo(true);
  };

  // ======================== For Data Table ===================

  const [page, setPage] = useState(0);
  const [numberOfItemsPerPageList] = useState([2, 4]);
  const [itemsPerPage, onItemsPerPageChange] = useState(
    numberOfItemsPerPageList[0],
  );
  const [items] = useState([
    {
      key: 1,
      SerialNumber: '01',
      Item: 'Hosting',
      Price: 100,
      Qty: 16,
      total: '01',
    },
    {
      key: 2,
      SerialNumber: '01',
      Item: 'Hosting',
      Price: 1000,
      Qty: 16,
      total: '01',
    },
    {
      key: 3,
      SerialNumber: '01',
      Item: 'Hosting',
      Price: 10,
      Qty: 16,
      total: '01',
    },
    {
      key: 4,
      SerialNumber: '01',
      Item: 'Hosting',
      Price: 10,
      Qty: 16,
      total: '01',
    },
    {
      key: 5,
      SerialNumber: '01',
      Item: 'Hosting',
      Price: 10,
      Qty: 16,
      total: '01',
    },
    {
      key: 6,
      SerialNumber: '01',
      Item: 'Hosting',
      Price: 10,
      Qty: 16,
      total: '01',
    },
    {
      key: 7,
      SerialNumber: '01',
      Item: 'Hosting',
      Price: 10,
      Qty: 16,
      total: '01',
    },
  ]);
  const from = page * itemsPerPage;
  const to = Math.min((page + 1) * itemsPerPage, items.length);

  useEffect(() => {
    setPage(0);
  }, [itemsPerPage]);

  return (
    <SafeAreaView>
      <ScrollView>
        {/* Reuse GradientHeader component */}
        <GradientHeader
          title="Ledger"
          onBackPress={() => {
            navigation.goBack();
          }}
        />

        {/* ================= ADD CUSTOMER Goes here */}
        <View style={{width: '90%', alignSelf: 'center', marginTop: '5%'}}>
          <DropDownInput onPress={toggleModal} text="Customer" />
        </View>

        <View style={styles.mainContentContainer}>
          <View style={{flexDirection: 'row', width: '80%'}}>
            <View style={styles.customerBar}>
              <Text style={styles.categoryTitle}>From: </Text>
              <TouchableOpacity onPress={() => showDatepicker()}>
                <CalanderIcon name="calendar-alt" size={30} color="#262163" />
              </TouchableOpacity>
            </View>

            <View style={styles.customerBar}>
              <Text style={styles.categoryTitle}>To: </Text>
              <TouchableOpacity onPress={() => showDatepickerTo()}>
                <CalanderIcon name="calendar-alt" size={30} color="#262163" />
              </TouchableOpacity>
            </View>
          </View>

          {showPicker && (
            <DateTimePicker
              value={date}
              mode="date"
              display="default"
              onChange={onDateChange}
            />
          )}

          {showPickerTo && (
            <DateTimePicker
              value={dateTo}
              mode="date"
              display="default"
              onChange={onDateChangeTo}
            />
          )}
        </View>

        <View style={{width: '40%', alignSelf: 'flex-end', marginRight: '5%'}}>
          <Button
            title={'Generate'}
            customStyles={{backgroundColor: Colors.blue}}
            onPress={() => {}}
          />
        </View>

        {/* ============== DATA TABLE ============= */}
        <ScrollView style={{width: '90%', alignSelf: 'center'}}>
          <DataTable>
            <DataTable.Header>
              <DataTable.Title>Sr. No</DataTable.Title>
              <DataTable.Title numeric>Item</DataTable.Title>
              <DataTable.Title numeric>Price</DataTable.Title>
              <DataTable.Title numeric>Qty</DataTable.Title>
              <DataTable.Title numeric>Total</DataTable.Title>
            </DataTable.Header>

            {items.slice(from, to).map(item => (
              <DataTable.Row key={item.key}>
                <DataTable.Cell>{item.SerialNumber}</DataTable.Cell>
                <DataTable.Cell numeric>{item.Item}</DataTable.Cell>
                <DataTable.Cell numeric>{item.Price}</DataTable.Cell>
                <DataTable.Cell numeric>{item.Qty}</DataTable.Cell>
                <DataTable.Cell numeric>{item.total}</DataTable.Cell>
              </DataTable.Row>
            ))}
            <DataTable.Pagination
              page={page}
              numberOfPages={Math.ceil(items.length / itemsPerPage)}
              onPageChange={page => setPage(page)}
              label={`${from + 1}-${to} of ${items.length}`}
              numberOfItemsPerPageList={numberOfItemsPerPageList}
              numberOfItemsPerPage={itemsPerPage}
              onItemsPerPageChange={onItemsPerPageChange}
              showFastPaginationControls
              selectPageDropdownLabel={'Rows per page'}
            />
          </DataTable>
        </ScrollView>

        <View style={styles.IconsContainer}>
          <TouchableOpacity>
            <PrintIcon name="printer" color={Colors.blue} size={28}></PrintIcon>
          </TouchableOpacity>

          <TouchableOpacity>
            <ShareIcon name="share" color={Colors.blue} size={28}></ShareIcon>
          </TouchableOpacity>

          <TouchableOpacity>
            <DownloadIcon
              name="download"
              color={Colors.blue}
              size={28}></DownloadIcon>
          </TouchableOpacity>
        </View>

        {/* ========================= MODAL 01 (Lower swipe modal) ==================== */}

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

        {/* <Modal isVisible={modalVisible} style={styles.ModalStyle}>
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
            </View> */}

        {/* ======= Empty View for border ========= */}
        {/* <View
              style={{
                borderBottomWidth: 1,
                borderBottomColor: '#bebebe',
                marginTop: '5%',
                opacity: 0.5,
              }}></View> */}

        {/* ============= Modal Search box ============ */}
        {/* <View style={styles.SearchBoxcontainer}>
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
        </Modal> */}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  mainContentContainer: {
    alignSelf: 'center',
    width: '90%',
  },
  text: {
    fontSize: 18,
    color: Colors.black,
  },

  customerBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '60%',
    marginRight: 12,
    backgroundColor: Colors.white,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
    marginBottom: 15,

    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },

  categoryTitle: {
    fontWeight: '400',
    fontSize: 16,
  },
  statsContainer: {
    alignSelf: 'center',
    marginTop: '3%',
    backgroundColor: 'white',
    width: '90%',
    alignItems: 'center',
    padding: 20,
    borderTopLeftRadius: 10,
    borderTopEndRadius: 10,

    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },

  titleText: {
    color: Colors.blue,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  grossText: {
    color: 'green',
    fontWeight: 'bold',
  },

  grossProfitContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
    backgroundColor: '#e8fae8',
    alignSelf: 'center',
    alignItems: 'center',
    padding: 20,
    borderBottomLeftRadius: 10,
    borderBottomEndRadius: 10,

    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },

  noDataText: {
    color: Colors.gray,
    marginTop: 10,
  },

  dynamicData: {
    flexDirection: 'row',
    paddingVertical: 4,
    justifyContent: 'space-between',
    width: '90%',
  },

  TotalStyles: {
    fontWeight: 'bold',
    color: 'black',
    fontSize: 14,
  },

  CustomerBar: {
    width: '90%',
    marginTop: '5%',
    alignSelf: 'center',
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

  IconsContainer: {
    width: '40%',
    alignSelf: 'center',
    flexDirection: 'row',
    marginVertical: '6%',
    justifyContent: 'space-between',
  },
});

export default Ledger;
