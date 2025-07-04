import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import IncomeScreen from './Income';
import ExpenseScreen from './Expense';
const Tab = createMaterialTopTabNavigator();

function IncomeExpenseTabs() {
  return (
    <Tab.Navigator
      style={{minHeight: 1000}}
      screenOptions={{
        style: {
          backgroundColor: 'transparent',
          position: 'absolute',
          borderTopWidth: 0,
          elevation: 0,
        },
        tabBarActiveTintColor: 'white',
        tabBarInactiveTintColor: 'white',
        tabBarIndicatorStyle: {
          backgroundColor: '#394b8d',
          height: 3,
        },
        tabBarStyle: {
          backgroundColor: '#394b8d',
          fontSize: 16,
          fontWeight: 'bold',
          elevation: 0,
          borderBottomColor: '#394b8d',
        },
        tabBarLabelStyle: {
          fontSize: 16,
          textTransform: 'capitalize',
          fontWeight: 'bold',
          height: 22,
        },
      }}>
      <Tab.Screen
        name="Income"
        component={IncomeScreen}
        options={{
          title: 'Income',
          headerTitleStyle: {
            color: '#394b8d',
            fontSize: 13,
          },
          headerTintColor: '#fff',
        }}
      />
      <Tab.Screen
        name="ExpenseScreen"
        component={ExpenseScreen}
        options={{
          title: 'Expense',
          headerTitleStyle: {
            color: '#394b8d',
            fontSize: 13,
          },
          headerTintColor: '#fff',
        }}
      />
    </Tab.Navigator>
  );
}

export default IncomeExpenseTabs;
