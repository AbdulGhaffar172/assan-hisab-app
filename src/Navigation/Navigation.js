import react from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {NavigationContainer} from '@react-navigation/native';
const Stack = createStackNavigator();
import SplashScreen from '../Screens/SplashScreen/SplashScreen';
import SwipeNavigation from '../SwipeNavigation/SwipeNavigation';
import Expense from '../TabNavigation/Income';
import Income from '../Screens/Income/Income';
import UserDashBoard from '../Screens/UserDashBoard/UserDashBoard';
import OnBoardingScreen1 from '../Screens/OnBoardingScreens/OnBoardingScreen1';
import OnBoardingScreen2 from '../Screens/OnBoardingScreens/OnBoardingScreen2';
import OnBoardingScreen3 from '../Screens/OnBoardingScreens/OnBoardingScreen3';
import OnBoardingScreen4 from '../Screens/OnBoardingScreens/OnBoardingScreen4';
import OnBoardingScreen5 from '../Screens/OnBoardingScreens/OnBoardingScreen5';
import OnBoardingScreen6 from '../Screens/OnBoardingScreens/OnBoardingScreen6';
import SignUp from '../Screens/Auth/SignUp';
import SignIn from '../Screens/Auth/SignIn';
import TransactionDetails from '../Screens/TransactionDetails/TransactionDetails';
import ResetPassword from '../Screens/ResetPassword/ResetPassword';
import AccountVerification from '../Screens/Account Verification/Account-Verification';
import AddBusiness from '../Screens/Add Business/Add-Business';
import AccountHead from '../Screens/Account-Head/Account-Head';
import BankAccount from '../Screens/AddBankAccount/AddBankAccount';
import AccountEstablished from '../Screens/Account-Established/AccountEstablished';
import Swiper from '../swiper/swiper';
import Parent from '../Parent';
import UpdateDelete from '../../src/Screens/UpdateDeleteOnSwipe';
import GenerateInvoiceSummary from '../Screens/GenerateInvoiceSummary/GenerateInvoiceSummary';
import Test from '../Screens/test';
import GenerateInvoiceAddItem from '../Screens/GenerateInvoiceAddItem/GenerateInvoiceAddItem';
import PayableInvoice from '../Screens/PayableInvoice/PayableInvoice';
import InvoiceTransactionDetails from '../Screens/InvoiceTransactionDetails/InvoiceTransactionDetails';
import AddIncome from '../Screens/AddIncome/AddIncome';
import AddExpense from '../Screens/AddExpense/AddExpense';
import Profit from '../Screens/Profit/Profit';
import CashInOut from '../Screens/CashInOut/CashInOut';
import Ledger from '../Screens/Ledger/Ledger';
import Vendors from '../Screens/Vendor/Vendors';
import AddVendors from '../Screens/Vendor/AddVendor';
import Projects from '../Screens/Projects/Projects';
import Customers from '../Screens/Customers/Customers';
import Employees from '../Screens/Employees/Employees';
import BankAccountDrawer from '../Screens/BankAccount/BankAccount';
import Department from '../Screens/Department/Department';
import AddProject from '../Screens/Projects/AddProject';
import AccountHeadDrawer from '../Screens/AccountHead/AccountHead';
import AddCustomer from '../Screens/Customers/AddCustomer';
import AddDepartment from '../Screens/Department/AddDepartment';
import AddEmployees from '../Screens/Employees/AddEmployees';
import AddBankAccount from '../Screens/BankAccount/AddBankAccount';
import AddAccountHead from '../Screens/AccountHead/AddAccountHead';
import GenerateInvoice from '../Screens/GenerateInvoice/GenerateInvoice';
import ForgotPassword from '../Screens/ForgotPassword/ForgotPassword';
import SetPassword from '../Screens/SetPassword/SetPassword';
import ExpenseTransactionDetails from '../Screens/ExpenseTransactionDetails/ExpenseTransactionDetails';

function MyStack() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{headerShown: false}}
        initialRouteName="SplashScreen">
        <Stack.Screen name="SplashScreen" component={SplashScreen} />
        <Stack.Screen name="Test" component={Test} />
        <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
        <Stack.Screen name="SetPassword" component={SetPassword} />
        <Stack.Screen name="AddBankAccount" component={AddBankAccount} />
        <Stack.Screen name="AddAccountHead" component={AddAccountHead} />
        <Stack.Screen name="AddEmployees" component={AddEmployees} />
        <Stack.Screen name="AddDepartment" component={AddDepartment} />
        <Stack.Screen name="AddVendors" component={AddVendors} />
        <Stack.Screen name="AddCustomer" component={AddCustomer} />
        <Stack.Screen name="AddProject" component={AddProject} />
        <Stack.Screen name="Department" component={Department} />
        <Stack.Screen name="BankAccountDrawer" component={BankAccountDrawer} />
        <Stack.Screen name="AccountHeadDrawer" component={AccountHeadDrawer} />
        <Stack.Screen name="Employees" component={Employees} />
        <Stack.Screen name="Vendors" component={Vendors} />
        <Stack.Screen name="Customers" component={Customers} />
        <Stack.Screen name="Profit" component={Profit} />
        <Stack.Screen name="Ledger" component={Ledger} />
        <Stack.Screen name="Projects" component={Projects} />
        <Stack.Screen name="UpdateDelete" component={UpdateDelete} />
        <Stack.Screen name="PayableInvoice" component={PayableInvoice} />
        <Stack.Screen name="SignUp" component={SignUp} />
        <Stack.Screen name="CashInOut" component={CashInOut} />
        <Stack.Screen name="Parent" component={Parent} />
        <Stack.Screen name="GenerateInvoice" component={GenerateInvoice} />
        <Stack.Screen name="AddExpense" component={AddExpense} />
        <Stack.Screen name="AddIncome" component={AddIncome} />
        <Stack.Screen name="UserDashBoard" component={UserDashBoard} />
        <Stack.Screen name="Swiper" component={Swiper} />
        <Stack.Screen name="SwipeNavigation" component={SwipeNavigation} />
        <Stack.Screen name="AccountHead" component={AccountHead} />
        <Stack.Screen name="SignIn" component={SignIn} />
        <Stack.Screen name="BankAccount" component={BankAccount} />
        <Stack.Screen name="Expense" component={Income} />
        <Stack.Screen name="Income" component={Income} />
        <Stack.Screen name="AddBusiness" component={AddBusiness} />
        <Stack.Screen name="ResetPassword" component={ResetPassword} />
        <Stack.Screen name="OnBoardingScreen1" component={OnBoardingScreen1} />
        <Stack.Screen name="OnBoardingScreen2" component={OnBoardingScreen2} />
        <Stack.Screen name="OnBoardingScreen3" component={OnBoardingScreen3} />
        <Stack.Screen name="OnBoardingScreen4" component={OnBoardingScreen4} />
        <Stack.Screen name="OnBoardingScreen5" component={OnBoardingScreen5} />
        <Stack.Screen name="OnBoardingScreen6" component={OnBoardingScreen6} />

        <Stack.Screen
          name="GenerateInvoiceSummary"
          component={GenerateInvoiceSummary}
        />

        <Stack.Screen
          name="GenerateInvoiceAddItem"
          component={GenerateInvoiceAddItem}
        />

        <Stack.Screen
          name="TransactionDetails"
          component={TransactionDetails}
        />

        <Stack.Screen
          name="InvoiceTransactionDetails"
          component={InvoiceTransactionDetails}
        />

        <Stack.Screen
          name="ExpenseTransactionDetails"
          component={ExpenseTransactionDetails}
        />

        <Stack.Screen
          name="AccountEstablished"
          component={AccountEstablished}
        />

        <Stack.Screen
          name="AccountVerification"
          component={AccountVerification}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default MyStack;
