import {View, Text, ScrollView} from 'react-native';
import React from 'react';
// import BottomNavigation from './Bottom/Bottom';
import DrawerNavigator from './Drawer/DrawerNavigator';
const Parent = () => {
  return (
    <View style={{flex: 1}}>
      <DrawerNavigator />
    </View>
  );
};

export default Parent;
