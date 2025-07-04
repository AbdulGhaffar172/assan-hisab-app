import {SafeAreaView, StyleSheet} from 'react-native';
import Header from '../../Components/BottomScreensHeader/BottomScreensHeader';
import SearchBar from '../../Components/SearchBar/SearchBar';
import Card from '../../Components/IncomeExpenseCard.js/IncomeExpenseCard';
import PlusButton from '../../Components/PlusIcon/PlusIcon';
import { Text } from 'react-native-paper';

const Income = ({navigation, route}) => {
  const {
    customer,
    accountHead,
    paymentMethod,
    amount,
    description,
    // fileName,
  } = route.params || {};
  const handleSearch = () => {
    // Perform search logic here
  };

  const handleFilter = () => {
    // Perform filter logic here
  };

  return (
    <SafeAreaView style={styles.mainContainer}>
      <Header navigation={navigation} title="Income" />

      {/* ================= Search bar and filter Icon ============== */}
      <SearchBar handleSearch={handleSearch} handleFilter={handleFilter} />
      {/* <Text style={{color:'black', fontSize:20, fontWeight:'bold'}}>{amount}</Text> */}
      {/* ===================== Card =================== */}
      <Card
  navigation={navigation}
  navigateTo="TransactionDetails"
  params={{
    customer,
    accountHead,
    paymentMethod,
    amount,
    description,
  }}
/>


      {/* ============ PLUS ICON ============== */}
      <PlusButton navigation={navigation} navigateTo={'AddIncome'} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  mainContainer: {flex: 1},
});

export default Income;
