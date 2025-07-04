import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {Text, View, StyleSheet} from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import CashBookIcon from 'react-native-vector-icons/MaterialCommunityIcons';

import Home from '../Screens/UserDashBoard/UserDashBoard';
import Expense from '../Screens/Expense/Expense';
import Income from '../Screens/Income/Income';
import CashBook from '../Screens/CashBook/CashBook';
import Invoice from '../Screens/Invoice/Invoice';
import {Colors} from '../../assets/Colors/colors';

const Tab = createBottomTabNavigator();

function BottomTab() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: Colors.white,
          position: 'absolute',
          height: 60,
          bottom: 22,
        },
        tabBarActiveTintColor: Colors.blue,
        tabBarInactiveTintColor: Colors.Grey,
      }}>
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({focused, color}) =>
            focused ? (
              <View style={styles.mainContainer}>
                <View style={styles.plusCircle}>
                  <FontAwesome5 name="home" size={25} color={Colors.white} />
                </View>
              </View>
            ) : (
              <FontAwesome5 name="home" size={20} color={color} />
            ),
        }}
      />
      <Tab.Screen
        name="Income"
        component={Income}
        options={{
          tabBarLabel: 'Income',
          tabBarIcon: ({focused, color}) =>
            focused ? (
              <View style={styles.mainContainer}>
                <View style={styles.plusCircle}>
                  <FontAwesome5
                    name="hand-holding-usd"
                    size={25}
                    color={Colors.white}
                  />
                </View>
              </View>
            ) : (
              <FontAwesome5 name="hand-holding-usd" size={20} color={color} />
            ),
        }}
      />
      <Tab.Screen
        name="Expense"
        component={Expense}
        options={{
          tabBarLabel: 'Expense',
          tabBarIcon: ({focused, color}) =>
            focused ? (
              <View style={styles.mainContainer}>
                <View style={styles.plusCircle}>
                  <FontAwesome5
                    name="money-check-alt"
                    size={25}
                    color={Colors.white}
                  />
                </View>
              </View>
            ) : (
              <FontAwesome5 name="money-check-alt" size={20} color={color} />
            ),
        }}
      />
      <Tab.Screen
        name="Invoice"
        component={Invoice}
        options={{
          tabBarLabel: 'Invoice',
          tabBarIcon: ({focused, color}) =>
            focused ? (
              <View style={styles.mainContainer}>
                <View style={styles.plusCircle}>
                  <CashBookIcon
                    name="book-alert-outline"
                    size={25}
                    color={Colors.white}
                  />
                </View>
              </View>
            ) : (
              <CashBookIcon
                name="book-alert-outline"
                size={20}
                color={color}
              />
            ),
        }}
      />
      <Tab.Screen
        name="CashBook"
        component={CashBook}
        options={{
          tabBarLabel: 'CashBook',
          tabBarIcon: ({focused, color}) =>
            focused ? (
              <View style={styles.mainContainer}>
                <View style={styles.plusCircle}>
                  <FontAwesome5
                    name="file-invoice-dollar"
                    size={25}
                    color={Colors.white}
                  />
                </View>
              </View>
            ) : (
              <FontAwesome5
                name="file-invoice-dollar"
                size={20}
                color={color}
              />
            ),
        }}
      />
    </Tab.Navigator>
  );
}
export default BottomTab;
const styles = StyleSheet.create({
  mainContainer: {
    position: 'absolute',
    top: -20,

    justifyContent: 'center',
    alignItems: 'center',
  },
  textlabel: {
    color: Colors.blue,
    bottom: 7,
    fontSize: 13,
    fontWeight: '400',
  },
  innerContainer: {
    backgroundColor: Colors.white,
    width: 60,
    height: 60,
    borderRadius: 60,
    elevation: 5,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: Colors.white,
  },
  plusCircle: {
    backgroundColor: Colors.blue,
    width: 50,
    height: 50,
    borderRadius: 50,
    elevation: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
