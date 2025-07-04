import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {DrawerContentScrollView} from '@react-navigation/drawer';
import LinearGradient from 'react-native-linear-gradient';
import {Colors} from '../../assets/Colors/colors';
import Images from '../../assets/Images/Images';
import ProfitIcon from 'react-native-vector-icons/dist/FontAwesome5';
import CashInOutIcon from 'react-native-vector-icons/dist/MaterialCommunityIcons';
import LedgerIcon from 'react-native-vector-icons/dist/MaterialCommunityIcons';
import ProjectIcon from 'react-native-vector-icons/dist/Octicons';
import CustomerIcon from 'react-native-vector-icons/dist/Ionicons';
import VendorIcon from 'react-native-vector-icons/dist/Fontisto';
import EmployeesIcon from 'react-native-vector-icons/dist/Fontisto';
import AccounHeadIcon from 'react-native-vector-icons/dist/Fontisto';
import BankIcon from 'react-native-vector-icons/dist/FontAwesome';
import DepartmentIcon from 'react-native-vector-icons/dist/FontAwesome5';
import LogoutIcon from 'react-native-vector-icons/dist/AntDesign';
import {useNavigation} from '@react-navigation/native';
const CustomDrawer = props => {
  const navigation = useNavigation();
  return (
    <LinearGradient
      colors={[Colors.HeaderDarker, Colors.HeaderDark, Colors.HeaderLight]}
      style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
      }}>
      <DrawerContentScrollView {...props}>
        {/* ============== Image, User Name goes here */}
        <View style={styles.HeaderContainer}>
          <Image
            source={Images.UserImage}
            resizeMode="contain"
            style={styles.UserImage}></Image>
          <Text
            style={{
              fontWeight: 'bold',
              fontSize: 18,
              marginVertical: 5,
              color: 'white',
              marginTop: 11,
            }}>
            Muhammad Adnan Tariq
          </Text>
          <View>
            <Text style={{color: 'white', fontSize: 16}}>
              Friends IT Solution
            </Text>
          </View>
          {/* =========================== 01 =================================== */}
          <View style={styles.ScreenContainer}>
            {/* =============== Screens goes here ==REPORTS===  =========== */}
            <Text style={styles.HeadingText}>Reports</Text>

            {/* ======== Screen Options PROFIT goes here ========== */}
            <View style={styles.LinkContainer}>
              <ProfitIcon name="coins" size={18} color="white"></ProfitIcon>
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate('Profit');
                }}>
                <Text style={styles.LinkText}>Profit</Text>
              </TouchableOpacity>
            </View>
            {/* ======== Screen Options CASH IN OUT goes here ========== */}
            <View style={styles.LinkContainer}>
              <CashInOutIcon
                name="cash-register"
                size={18}
                color="white"></CashInOutIcon>
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate('CashInOut');
                }}>
                <Text style={styles.LinkText}>Cash In/Out</Text>
              </TouchableOpacity>
            </View>
            {/* ======== Screen Options LEDGER goes here ========== */}
            <View style={styles.LinkContainer}>
              <LedgerIcon
                name="book-alert-outline"
                size={18}
                color="white"></LedgerIcon>
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate('Ledger');
                }}>
                <Text style={styles.LinkText}>Ledger</Text>
              </TouchableOpacity>
            </View>
            {/* =================================== */}
          </View>

          {/* =========================== 02 =================================== */}
          <View style={styles.ScreenContainer}>
            {/* =============== Screens goes here ==REPORTS===  =========== */}
            <Text style={styles.HeadingText}>List</Text>

            {/* ======== Screen Options PROFIT goes here ========== */}
            <View style={styles.LinkContainer}>
              <ProjectIcon name="project" size={18} color="white"></ProjectIcon>
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate('Projects');
                }}>
                <Text style={styles.LinkText}>Projects</Text>
              </TouchableOpacity>
            </View>
            {/* ======== Screen Options CASH IN OUT goes here ========== */}
            <View style={styles.LinkContainer}>
              <CustomerIcon
                name="person-circle-outline"
                size={18}
                color="white"></CustomerIcon>
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate('Customers');
                }}>
                <Text style={styles.LinkText}>Customers</Text>
              </TouchableOpacity>
            </View>
            {/* ======== Screen Options LEDGER goes here ========== */}
            <View style={styles.LinkContainer}>
              <VendorIcon
                name="shopping-store"
                size={16}
                color="white"></VendorIcon>
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate('Vendors');
                }}>
                <Text style={styles.LinkText}>Vendors</Text>
              </TouchableOpacity>
            </View>

            {/* ======== Screen Options EMPLOYEES goes here ========== */}
            <View style={styles.LinkContainer}>
              <EmployeesIcon
                name="persons"
                size={18}
                color="white"></EmployeesIcon>
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate('Employees');
                }}>
                <Text style={styles.LinkText}>Employees</Text>
              </TouchableOpacity>
            </View>
            {/* =================================== */}
          </View>

          {/* =========================== 03 =================================== */}
          <View style={styles.ScreenContainer}>
            {/* =============== Screens goes here ==REPORTS===  =========== */}
            <Text style={styles.HeadingText}>Settings</Text>

            {/* ======== Screen Options PROFIT goes here ========== */}
            <View style={styles.LinkContainer}>
              <AccounHeadIcon
                name="person"
                size={18}
                color="white"></AccounHeadIcon>
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate('AccountHeadDrawer');
                }}>
                <Text style={styles.LinkText}>Account Head</Text>
              </TouchableOpacity>
            </View>
            {/* ======== Screen Options CASH IN OUT goes here ========== */}
            <View style={styles.LinkContainer}>
              <BankIcon name="bank" size={18} color="white"></BankIcon>
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate('BankAccountDrawer');
                }}>
                <Text style={styles.LinkText}>Bank Account</Text>
              </TouchableOpacity>
            </View>
            {/* ======== Screen Options LEDGER goes here ========== */}
            <View style={styles.LinkContainer}>
              <DepartmentIcon
                name="building"
                size={18}
                color="white"></DepartmentIcon>
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate('Department');
                }}>
                <Text style={styles.LinkText}>Department</Text>
              </TouchableOpacity>
            </View>
            {/* =================================== */}
          </View>

          <TouchableOpacity
            style={styles.ButtonContainer}
            onPress={() => {
              navigation.navigate('SignIn');
            }}>
            <Text style={styles.btnText}>LogOut</Text>
            <LogoutIcon name="logout" size={14} color="white"></LogoutIcon>
          </TouchableOpacity>
        </View>
      </DrawerContentScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  UserImage: {
    height: 80,
    width: 80,
    borderRadius: 45,
    marginRight: '1%',
    borderColor: 'white',
    borderWidth: 3,
    borderColor: 'white',
  },
  ScreenContainer: {
    alignItems: 'flex-start',
    marginTop: '5%',
    marginLeft: -25,
    borderBottomWidth: 1,
    borderBottomColor: 'white',
    width: '70%',
    //backgroundColor: 'red',
  },
  LinkContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 15,
    //backgroundColor: 'red',
  },

  HeaderContainer: {
    alignItems: 'center',
    marginTop: '5%',
    //backgroundColor: 'red',
  },

  LinkText: {
    color: 'white',
    marginLeft: 10,
    fontWeight: 'bold',
    fontSize: 16,
  },

  HeadingText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
    marginVertical: 10,
  },

  ButtonContainer: {
    flexDirection: 'row',
    padding: 6,
    backgroundColor: '#394b8d',

    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 30,
  },

  btnText: {
    color: 'white',
    fontSize: 15,
    marginRight: 6,
    fontWeight: 'bold',
  },
});

export default CustomDrawer;
