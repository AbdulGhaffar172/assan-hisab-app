import {SafeAreaView, StyleSheet} from 'react-native';
import Header from '../../Components/BottomScreensHeader/BottomScreensHeader';
import SearchBar from '../../Components/SearchBar/SearchBar';
import Card from '../../Components/IncomeExpenseCard.js/IncomeExpenseCard';
import PlusButton from '../../Components/PlusIcon/PlusIcon';

const Income = ({navigation}) => {
  const handleSearch = () => {
    // Perform search logic here
  };

  const handleFilter = () => {
    // Perform filter logic here
  };

  return (
    <SafeAreaView style={styles.mainContainer}>
      <Header navigation={navigation} title="Expense" />

      {/* ================= Search bar and filter Icon ============== */}
      <SearchBar handleSearch={handleSearch} handleFilter={handleFilter} />

      {/* ===================== Card =================== */}
      <Card navigation={navigation} navigateTo={'TransactionDetails'} />

      {/* ============ PLUS ICON ============== */}
      <PlusButton navigation={navigation} navigateTo={'AddExpense'} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  mainContainer: {flex: 1},
});

export default Income;
