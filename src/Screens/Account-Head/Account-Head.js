import React, {useState} from 'react';
import {
  Text,
  View,
  Image,
  StyleSheet,
  TextInput,
  ImageBackground,
} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {SafeAreaView} from 'react-native-safe-area-context';
import ArrowleftIcon from 'react-native-vector-icons/dist/Ionicons';
import {Colors} from '../../../assets/Colors/colors';
import Images from '../../../assets/Images/Images';
import Expense from '../../TabNavigation/Income';
import Expenses from '../../TabNavigation/Expense';
import {useNavigation} from '@react-navigation/native';
import {ScrollView} from 'native-base';
const AccountHead = () => {
  const navigation = useNavigation();
  const [activeindex, setActiveIndex] = useState(0);
  return (
    <SafeAreaView>
      <View>
        <ImageBackground
          source={Images.RegisterBackgroundImage}
          style={{width: '100%', height: '100%'}}
          resizeMode="cover">
          {/* =========== BACK ARROW =============== */}
          <View style={styles.BackAndSkipContainer}>
            <TouchableOpacity onPress={() => {}}>
              <ArrowleftIcon
                style={styles.Icons}
                name="arrow-back"
                color={Colors.black}
                size={25}></ArrowleftIcon>
            </TouchableOpacity>

            {/* ========== SKIP ============== */}

            <TouchableOpacity
              onPress={() => {
                navigation.navigate('BankAccount');
              }}>
              <Text style={styles.SkipText}>Skip</Text>
            </TouchableOpacity>
          </View>

          {/* ========== PAGE TITLE ============ */}
          <View style={styles.TitleContainer}>
            <Text style={styles.TitleText}>Account Head</Text>
          </View>

          {/* =========== TABS ============= */}
          <View style={styles.TabMainContainer}>
            <View
              style={{
                flexDirection: 'row',
                height: '10%',
                width: '100%',
                backgroundColor: Colors.Grey,
              }}>
              <TouchableOpacity
                onPress={() => {
                  setActiveIndex(0);
                }}
                style={{
                  justifyContent: 'center',
                  paddingLeft: 41,
                  paddingRight: 41,
                  height: '100%',
                  width: '100%',
                  backgroundColor:
                    activeindex === 0 ? Colors.blue : Colors.Grey,
                  elevation: activeindex === 0 ? 15 : 0,
                }}>
                <Text style={{color: Colors.white, fontSize: 14}}>Income</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  setActiveIndex(1);
                }}
                style={{
                  justifyContent: 'center',
                  paddingLeft: 43,
                  paddingRight: 43,
                  height: '100%',
                  width: '100%',
                  backgroundColor:
                    activeindex === 1 ? Colors.blue : Colors.Grey,
                  elevation: activeindex === 1 ? 15 : 0,
                }}>
                <Text style={{color: Colors.white, fontSize: 14}}>Expense</Text>
              </TouchableOpacity>
            </View>
            {activeindex === 0 ? <Expense /> : <Expenses />}
          </View>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  MainContainer: {},

  TabMainContainer: {
    flex: 1,
    width: '70%',
    alignSelf: 'center',
  },

  Button: {
    marginHorizontal: 5,
  },

  BackAndSkipContainer: {
    flexDirection: 'row',
    width: '80%',
    alignSelf: 'center',
    marginTop: '6.5%',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  SkipText: {
    fontWeight: 'bold',
    color: Colors.black,
  },

  TitleContainer: {
    marginTop: '3%',
  },

  TitleText: {
    color: '#394b8d',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: '10%',
  },
});

export default AccountHead;
