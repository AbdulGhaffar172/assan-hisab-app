import React, {useState} from 'react';
import {View, Text, SafeAreaView, StyleSheet, ScrollView} from 'react-native';
import GradientHeader from '../../Components/Header/Header';
import Button from '../../Components/CustomeButton/CustomButton';
import {Colors} from '../../../assets/Colors/colors';
import DateTimePicker from '@react-native-community/datetimepicker';
import DatePickerButton from '../../Components/DatePickerButton/DatePickerButton';

const TransactionDetails = ({navigation}) => {
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);

  const [dateTo, setDateTo] = useState(new Date());
  const [showPickerTo, setShowPickerTo] = useState(false);

  const onDateChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShowPicker(Platform.OS === 'ios');
    setDate(currentDate);
  };

  const onDateChangeTo = (event, selectedDate) => {
    const currentDate = selectedDate || dateTo;
    setShowPickerTo(Platform.OS === 'ios');
    setDateTo(currentDate);
  };

  const showDatepicker = () => {
    setShowPicker(true);
  };

  const showDatepickerTo = () => {
    setShowPickerTo(true);
  };

  const [showData, setShowData] = useState(false);

  // Sample dynamic income data (replace with actual data from API or other source)
  const incomeData = [
    {label: 'Salary', value: 10000},
    {label: 'Bonus', value: 5000},
  ];

  // Calculate total income
  const totalIncome = incomeData.reduce((acc, item) => acc + item.value, 0);

  // Sample dynamic expense data (replace with actual data from API or other source)
  const expenseData = [
    {label: 'Hosting', value: 50},
    {label: 'Supplies', value: 200},
  ];

  // Calculate total expense
  const totalExpense = expenseData.reduce((acc, item) => acc + item.value, 0);

  // Calculate gross profit
  const grossProfit = totalIncome - totalExpense;

  return (
    <SafeAreaView>
      <ScrollView>
        {/* Reuse GradientHeader component */}
        <GradientHeader
          title="Profit"
          onBackPress={() => {
            navigation.goBack();
          }}
        />

        <View style={styles.mainContentContainer}>
          {/* =============== Show date buttons =============== */}
          <View style={styles.dateContainer}>
            <DatePickerButton label="From" onPress={showDatepicker} />
            <DatePickerButton label="To" onPress={showDatepickerTo} />
          </View>

          {showPicker && (
            <DateTimePicker
              value={date}
              mode="date"
              display="default"
              onChange={onDateChange}
            />
          )}

          {showPickerTo && (
            <DateTimePicker
              value={dateTo}
              mode="date"
              display="default"
              onChange={onDateChangeTo}
            />
          )}
        </View>

        <View style={styles.GenerateButtonContiner}>
          <Button
            title={'Generate'}
            customStyles={{backgroundColor: Colors.blue}}
            onPress={() => {
              setShowData(true);
            }}
          />
        </View>

        {showData && (
          <View>
            <View style={styles.statsContainer}>
              <Text style={styles.titleText}>Income</Text>

              {incomeData.length === 0 ? (
                <Text style={styles.noDataText}>No data found</Text>
              ) : (
                incomeData.map(item => (
                  <View key={item.label} style={styles.dynamicData}>
                    <Text>{item.label}: </Text>
                    <Text>Rs {item.value}</Text>
                  </View>
                ))
              )}

              {incomeData.length > 0 && (
                <View style={styles.dynamicData}>
                  <Text style={styles.TotalStyles}>Total: </Text>
                  <Text style={styles.TotalStyles}>Rs {totalIncome}</Text>
                </View>
              )}

              <Text style={[styles.titleText, {marginTop: '5%'}]}>Expense</Text>

              {expenseData.length === 0 ? (
                <Text style={styles.noDataText}>No data found</Text>
              ) : (
                expenseData.map(item => (
                  <View key={item.label} style={styles.dynamicData}>
                    <Text>{item.label}: </Text>
                    <Text>Rs {item.value}</Text>
                  </View>
                ))
              )}
              {expenseData.length > 0 && (
                <View style={styles.dynamicData}>
                  <Text style={styles.TotalStyles}>Total: </Text>
                  <Text style={styles.TotalStyles}>Rs {totalExpense}</Text>
                </View>
              )}
            </View>

            <View style={styles.grossProfitContainer}>
              <Text style={styles.grossText}>Gross Profit: </Text>
              <Text style={styles.grossText}>Rs {grossProfit}/-</Text>
            </View>

            <View style={{width: '50%', alignSelf: 'center', marginTop: '5%'}}>
              <Button
                title={'Print PDF'}
                customStyles={{backgroundColor: Colors.blue}}
                onPress={() => {}}
              />
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  mainContentContainer: {
    marginTop: '5%',
    alignSelf: 'center',
    width: '90%',
  },

  GenerateButtonContiner: {
    width: '40%',
    alignSelf: 'flex-end',
    marginRight: '5%',
  },

  dateContainer: {
    flexDirection: 'row',
  },

  text: {
    fontSize: 18,
    color: Colors.black,
  },

  customerBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '60%',
    marginRight: 12,
    backgroundColor: Colors.white,
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,

    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },

  categoryTitle: {
    fontWeight: '400',
    fontSize: 16,
  },
  statsContainer: {
    alignSelf: 'center',
    marginTop: '3%',
    backgroundColor: 'white',
    width: '90%',
    alignItems: 'center',
    padding: 20,
    borderTopLeftRadius: 10,
    borderTopEndRadius: 10,

    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },

  titleText: {
    color: Colors.blue,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  grossText: {
    color: 'green',
    fontWeight: 'bold',
  },

  grossProfitContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
    backgroundColor: '#e8fae8',
    alignSelf: 'center',
    alignItems: 'center',
    padding: 20,
    borderBottomLeftRadius: 10,
    borderBottomEndRadius: 10,

    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },

  noDataText: {
    color: Colors.gray,
    marginTop: 10,
  },

  dynamicData: {
    flexDirection: 'row',
    paddingVertical: 4,
    justifyContent: 'space-between',
    width: '90%',
  },

  TotalStyles: {
    fontWeight: 'bold',
    color: 'black',
    fontSize: 14,
  },
});

export default TransactionDetails;
