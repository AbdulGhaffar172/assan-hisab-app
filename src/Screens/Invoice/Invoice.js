import {SafeAreaView, StyleSheet} from 'react-native';
import Header from '../../Components/BottomScreensHeader/BottomScreensHeader';
import SearchBar from '../../Components/SearchBar/SearchBar';
import PlusButton from '../../Components/PlusIcon/PlusIcon';
import InvoiceCard from '../../Components/InvoiceCard/InvoiceCard';

const Income = ({navigation}) => {
  const handleSearch = () => {
    // Perform search logic here
  };

  const handleFilter = () => {
    // Perform filter logic here
  };

  return (
    <SafeAreaView style={styles.mainContainer}>
      <Header navigation={navigation} title="Invoice" />

      {/* ================= Search bar and filter Icon ============== */}
      <SearchBar handleSearch={handleSearch} handleFilter={handleFilter} />

      {/* ===================== Card =================== */}
      <InvoiceCard
        navigation={navigation}
        navigateTo={'InvoiceTransactionDetails'}
      />

      {/* ============ PLUS ICON ============== */}
      <PlusButton navigation={navigation} navigateTo={'GenerateInvoice'} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  mainContainer: {flex: 1},
});

export default Income;
