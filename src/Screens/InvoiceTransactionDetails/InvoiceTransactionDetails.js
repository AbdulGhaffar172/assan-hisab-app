import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import {React, useState, useRef, useEffect} from 'react';
import BackArrowIcon from 'react-native-vector-icons/dist/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import {Colors} from '../../../assets/Colors/colors';
import Images from '../../../assets/Images/Images';
import EditIcon from 'react-native-vector-icons/dist/FontAwesome5';
import PrintIcon from 'react-native-vector-icons/dist/AntDesign';
import ShareIcon from 'react-native-vector-icons/dist/Fontisto';
import DownloadIcon from 'react-native-vector-icons/dist/FontAwesome';
import {DataTable} from 'react-native-paper';

const InvoiceTransactionDetails = ({navigation}) => {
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
          <Text style={styles.ScreenTitle}>Transaction details</Text>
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

        {/* ===================== INVOICE TRANSACTION DETAILS IN TABLES ============== */}

        <View style={styles.DetailsContainer}>
          {/* ============= Image and Invoice number and date ========== */}
          <View style={styles.ImageAndInvoiceNumber}>
            <Image
              source={Images.AsanHisabLogo}
              resizeMode="contain"
              style={styles.Logo}></Image>

            <View>
              <Text>Invoice#378</Text>
              <Text>12 Feb 2023</Text>
            </View>
          </View>

          {/* =========== Attension / personal details ========== */}
          <View style={styles.PersonalDetailsContainer}>
            <Text>Attension</Text>
            <Text>Muhammad Adnan Tariq</Text>
            <Text>Chaklala scheme 3 Rawalpindi</Text>
            <Text>0302 9133638</Text>
          </View>

          {/* ============== DATA TABLE ============= */}

          <ScrollView>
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

          {/* ============= INVOICE SUMMERY ======= */}
          <View style={styles.InvoiceSummaryContainer}>
            <Text>Sub Total: Rs. 2,000/-</Text>
            <Text>Discount: 10%</Text>
            <Text>Tax(15%): Rs. 0/-</Text>
            <Text>Sub Total: Rs. 2,000/-</Text>
          </View>
        </View>

        <View style={styles.IconsContainer}>
          <TouchableOpacity>
            <EditIcon name="edit" color={Colors.blue} size={30}></EditIcon>
          </TouchableOpacity>

          <TouchableOpacity>
            <PrintIcon name="printer" color={Colors.blue} size={30}></PrintIcon>
          </TouchableOpacity>

          <TouchableOpacity>
            <ShareIcon name="share" color={Colors.blue} size={30}></ShareIcon>
          </TouchableOpacity>

          <TouchableOpacity>
            <DownloadIcon
              name="download"
              color={Colors.blue}
              size={30}></DownloadIcon>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  HeaderContainer: {
    width: '80%',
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
    marginTop: '13%',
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

  Logo: {
    height: 68,
    width: 68,
  },

  ImageAndInvoiceNumber: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '12%',
  },

  PersonalDetailsContainer: {
    marginBottom: '8%',
  },

  InvoiceSummaryContainer: {
    alignSelf: 'flex-end',
  },
});

export default InvoiceTransactionDetails;
