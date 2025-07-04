import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import AddBusiness from '../Screens/Add Business/Add-Business';
import AccountHead from '../Screens/Account-Head/Account-Head';
import AddBankAccount from '../Screens/AddBankAccount/AddBankAccount';

const Tab = createMaterialTopTabNavigator();

const CustomTabBar = () => {
  return null; // Return null to render no tabBar
};

function IncomeExpenseTabs() {
  return (
    <Tab.Navigator
      tabBar={props => <CustomTabBar {...props} />}
      screenOptions={{
        tabBarShowLabel: false,
        tabBarStyle: {elevation: 0},
        headerShown: false,
      }}>
      <Tab.Screen
        options={{
          tabBarIndicatorStyle: {display: 'none'},
        }}
        name="AddBusiness"
        component={AddBusiness}
      />
      <Tab.Screen
        options={{
          tabBarIndicatorStyle: {display: 'none'},
        }}
        name="AccountHead"
        component={AccountHead}
      />
      <Tab.Screen
        options={{
          tabBarIndicatorStyle: {display: 'none'},
        }}
        name="AddBankAccount"
        component={AddBankAccount}
      />
    </Tab.Navigator>
  );
}

export default IncomeExpenseTabs;
