import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  TextInput,
  Alert,
} from 'react-native';
import {React, useState, useRef} from 'react';
import BackArrowIcon from 'react-native-vector-icons/dist/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import {Colors} from '../../../assets/Colors/colors';
import Btn from '../../Components/Button/Button';
import {DataTable} from 'react-native-paper';
import {Swipeable} from 'react-native-gesture-handler';
import Modal from 'react-native-modal';
import EditIcon from 'react-native-vector-icons/dist/FontAwesome5';
import DeleteIcon from 'react-native-vector-icons/dist/MaterialCommunityIcons';
import {ScrollView} from 'react-native-gesture-handler';
const {height, width} = Dimensions.get('window');

const GenerateInvoiceAddItem = ({navigation}) => {
  //const {height, width} = Dimensions.get('window');

  //   ==================================== Data Grid ================
  const [modalVisible, setModalVisible] = useState(false);
  const [tableData, setTableData] = useState([
    {id: 1, name: 'John Doe', age: 25, email: 'john@example.com'},
    {id: 2, name: 'Jane Smith', age: 30, email: 'jane@example.com'},
    {id: 3, name: 'Bob Johnson', age: 35, email: 'bob@example.com'},
  ]);
  const [editedItem, setEditedItem] = useState(null);
  const [inputValues, setInputValues] = useState({
    itemName: '',
    itemAge: '',
    itemEmail: '',
  });

  const toggleModal = () => {
    setModalVisible(!modalVisible);
  };

  const handleDelete = itemId => {
    Alert.alert('Delete', 'Are you sure you want to delete this item?', [
      {text: 'Cancel', style: 'cancel'},
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          const updatedData = tableData.filter(item => item.id !== itemId);
          setTableData(updatedData);
        },
      },
    ]);
  };

  const handleEdit = item => {
    setEditedItem(item);
    toggleModal();
  };

  const handleSave = () => {
    const updatedData = tableData.map(item =>
      item.id === editedItem.id ? editedItem : item,
    );
    setTableData(updatedData);
    setEditedItem(null);
    toggleModal();
  };

  const handleCancel = () => {
    setEditedItem(null);
    toggleModal();
  };

  const handleChange = (value, field) => {
    setEditedItem(prevItem => ({...prevItem, [field]: value}));
  };

  const handleAdd = () => {
    if (
      inputValues.itemName.trim() === '' ||
      inputValues.itemAge.trim() === '' ||
      inputValues.itemEmail.trim() === ''
    ) {
      Alert.alert('Error', 'All fields are required.');
      return;
    }

    const newItem = {
      id: tableData.length > 0 ? tableData[tableData.length - 1].id + 1 : 1,
      name: inputValues.itemName,
      age: parseInt(inputValues.itemAge),
      email: inputValues.itemEmail,
    };

    const updatedData = [...tableData, newItem];
    setTableData(updatedData);

    setInputValues({
      itemName: '',
      itemAge: '',
      itemEmail: '',
    });
  };

  const DataRow = ({item}) => {
    const renderRightActions = () => {
      return (
        <View style={styles.rowActions}>
          <TouchableOpacity onPress={() => handleDelete(item.id)}>
            <DeleteIcon
              name="delete"
              size={24}
              color="red"
              style={styles.actionIcon}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleEdit(item)}>
            <EditIcon
              name="edit"
              size={24}
              color="blue"
              style={styles.actionIcon}
            />
          </TouchableOpacity>
        </View>
      );
    };

    return (
      <Swipeable renderRightActions={renderRightActions}>
        <DataTable.Row>
          {Object.values(item).map((value, index) => (
            <DataTable.Cell key={index}>{value}</DataTable.Cell>
          ))}
        </DataTable.Row>
      </Swipeable>
    );
  };
  //=================================================

  //==================================================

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
          {/* ================= ADD ITEM Goes here */}
          <Text
            style={{
              fontSize: 20,
              fontWeight: 'bold',
              color: Colors.blue,
              marginBottom: '3%',
            }}>
            Add Item
          </Text>

          <View style={styles.InputContainer}>
            <TextInput
              style={[styles.CustomerBar, {width: '55%'}]}
              placeholder="Item Name"
              value={inputValues.itemName}
              onChangeText={text =>
                setInputValues(prevValues => ({
                  ...prevValues,
                  itemName: text,
                }))
              }
            />
            <TextInput
              style={[styles.CustomerBar, {width: '19%'}]}
              keyboardType="numeric"
              placeholder={'QTY'}
              value={inputValues.itemAge}
              onChangeText={text =>
                setInputValues(prevValues => ({
                  ...prevValues,
                  itemAge: text,
                }))
              }
            />
            <TextInput
              style={[styles.CustomerBar, {width: '19%'}]}
              keyboardType="numeric"
              placeholder={'Price'}
              value={inputValues.itemEmail}
              onChangeText={text =>
                setInputValues(prevValues => ({
                  ...prevValues,
                  itemEmail: text,
                }))
              }
            />
          </View>

          <TouchableOpacity>
            <Btn
              title="Add"
              styles={[styles.Button, {alignSelf: 'flex-end', width: '22%'}]}
              onPress={() => {
                handleAdd();
              }}></Btn>
          </TouchableOpacity>
        </View>

        {/* ============================ Editable and Deleteable Data Grid rows =============== */}
        <ScrollView style={{width: '90%', alignSelf: 'center', height: 200}}>
          {tableData.length > 0 ? (
            <DataTable>
              <DataTable.Header>
                {Object.keys(tableData[0]).map((key, index) => (
                  <DataTable.Title key={index}>{key}</DataTable.Title>
                ))}
              </DataTable.Header>

              {tableData.map(item =>
                editedItem && editedItem.id === item.id ? (
                  <DataTable.Row key={item.id}>
                    {Object.keys(item).map((field, index) => (
                      <DataTable.Cell key={index}>
                        <TextInput
                          style={styles.input}
                          value={editedItem[field].toString()}
                          onChangeText={value => handleChange(value, field)}
                        />
                      </DataTable.Cell>
                    ))}
                    <DataTable.Cell style={styles.editCell}>
                      <TouchableOpacity onPress={handleSave}>
                        <Text style={styles.saveButtonText}>Save</Text>
                      </TouchableOpacity>
                      <TouchableOpacity onPress={handleCancel}>
                        <Text style={styles.cancelButtonText}>Cancel</Text>
                      </TouchableOpacity>
                    </DataTable.Cell>
                  </DataTable.Row>
                ) : (
                  <DataRow key={item.id} item={item} />
                ),
              )}
            </DataTable>
          ) : (
            <Text>No data available</Text>
          )}
        </ScrollView>

        {/* ================== Next button ================ */}
        <TouchableOpacity>
          <Btn
            title="Next"
            styles={[
              styles.Button,
              {
                alignSelf: 'center',
                marginTop: '4%',
                width: '40%',
                paddingVertical: '3%',
              },
            ]}
            onPress={() => {
              navigation.navigate('GenerateInvoiceSummary');
            }}></Btn>
        </TouchableOpacity>
        {/* ========================= MODAL 01 (Lower swipe modal) ==================== */}
        <Modal isVisible={modalVisible}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalHeading}>Edit Item</Text>
            <TextInput
              style={styles.modalInput}
              value={editedItem?.name}
              onChangeText={value => handleChange(value, 'name')}
            />
            <TextInput
              style={styles.modalInput}
              value={editedItem?.age?.toString()}
              onChangeText={value => handleChange(value, 'age')}
            />
            <TextInput
              style={styles.modalInput}
              value={editedItem?.email}
              onChangeText={value => handleChange(value, 'email')}
            />
            <TouchableOpacity style={styles.modalButton} onPress={handleSave}>
              <Text style={styles.modalButtonText}>Save</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalButton} onPress={handleCancel}>
              <Text style={styles.modalButtonText}>Cancel</Text>
            </TouchableOpacity>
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

  InputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
    marginTop: '15%',
    width: '90%',
    alignSelf: 'center',
  },

  CustomerBar: {
    backgroundColor: Colors.white,
    padding: 16,
    borderRadius: 12,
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
    paddingVertical: '1.4%',
    backgroundColor: '#262163',
  },

  SwipeUpContainer1: {
    position: 'absolute',
    bottom: -90,
    zIndex: 4,
    alignSelf: 'center',
  },

  //============================== Data grid Styles =================
  mainContentContainer: {
    marginTop: '15%',
    width: '90%',
    alignSelf: 'center',
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'blue',
    marginBottom: '3%',
  },
  inputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  input: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 4,
    paddingHorizontal: 8,
  },
  addButton: {
    alignSelf: 'flex-end',
    paddingVertical: '1.4%',
    paddingHorizontal: 10,
    backgroundColor: '#262163',
    borderRadius: 4,
    marginTop: 10,
  },
  addButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  rowActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  actionIcon: {
    marginHorizontal: 8,
  },
  editCell: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  saveButtonText: {
    color: 'green',
    fontWeight: 'bold',
    paddingHorizontal: 8,
  },
  cancelButtonText: {
    color: 'red',
    fontWeight: 'bold',
    paddingHorizontal: 8,
  },
  modalContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
  },
  modalHeading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  modalInput: {
    height: 40,
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 4,
    paddingHorizontal: 8,
    marginBottom: 10,
  },
  modalButton: {
    backgroundColor: '#262163',
    borderRadius: 4,
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginTop: 10,
    alignItems: 'center',
  },
  modalButtonText: {
    color: 'white',
    fontWeight: 'bold',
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

export default GenerateInvoiceAddItem;
