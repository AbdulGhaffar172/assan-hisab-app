import React, {useState} from 'react';
import {View, SafeAreaView, StyleSheet, ScrollView} from 'react-native';
import GradientHeader from '../../Components/Header/Header';
import {Colors} from '../../../assets/Colors/colors';
import DateTimePicker from '@react-native-community/datetimepicker';
import DatePickerButton from '../../Components/DatePickerButton/DatePickerButton';
import ClosingBalance from '../../Components/ClosingBalancecomponent/ClosingBalancecomponent';

const CashInOut = ({navigation}) => {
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

  return (
    <SafeAreaView>
      <ScrollView>
        {/* Reuse GradientHeader component */}
        <GradientHeader
          title="Cash In/Out"
          onBackPress={() => {
            navigation.goBack();
          }}
        />

        <View style={styles.mainContentContainer}>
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

        <ClosingBalance
          date="31/01/2023"
          name="M. Adnan Tariq"
          amount="10,000/-"
        />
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

  ClosingBalanceContainer: {
    flexDirection: 'row',
    width: '90%',
    alignSelf: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 10,
    marginTop: '4%',
    zIndex: 1,
  },

  ImageContainer: {
    backgroundColor: Colors.blue,
    paddingVertical: 16,
    paddingHorizontal: 15,
    borderRadius: 10,
    marginLeft: 10,
  },

  DetailsContainer: {
    width: '100%',
    paddingVertical: 20,
    paddingHorizontal: 15,
    borderRadius: 10,
  },

  TitleText: {
    color: Colors.blue,
    marginBottom: 5,
  },

  dateContainer: {
    flexDirection: 'row',
  },
});

export default CashInOut;
