import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  StyleSheet,
} from 'react-native';
import ShowIcon from 'react-native-vector-icons/dist/Entypo';
import FilterIcon from 'react-native-vector-icons/dist/FontAwesome';
import SquareIcon from 'react-native-vector-icons/dist/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import {BarChart} from 'react-native-gifted-charts';
import {Colors} from '../../../assets/Colors/colors';

const Chart = () => {
  const {height, width} = Dimensions.get('window');

  const barData = [
    {
      value: 40,
      label: 'Jan',
      spacing: 2,
      labelWidth: 30,
      labelTextStyle: {color: 'gray'},
      frontColor: 'green',
    },
    {value: 20, frontColor: 'red'},

    {
      value: 50,
      label: 'Feb',
      spacing: 2,
      labelWidth: 30,
      labelTextStyle: {color: 'gray'},
      frontColor: 'green',
    },
    {value: 40, frontColor: 'red'},
    {
      value: 75,
      label: 'Mar',
      spacing: 2,
      labelWidth: 30,
      labelTextStyle: {color: 'gray'},
      frontColor: 'green',
    },
    {value: 25, frontColor: 'red'},
    {
      value: 30,
      label: 'Apr',
      spacing: 2,
      labelWidth: 30,
      labelTextStyle: {color: 'gray'},
      frontColor: 'green',
    },
    {value: 20, frontColor: 'red'},
    {
      value: 60,
      label: 'May',
      spacing: 2,
      labelWidth: 30,
      labelTextStyle: {color: 'gray'},
      frontColor: 'green',
    },
    {value: 40, frontColor: 'red'},
    {
      value: 65,
      label: 'Jun',
      spacing: 2,
      labelWidth: 30,
      labelTextStyle: {color: 'gray'},
      frontColor: 'red',
    },
    {value: 30, frontColor: 'green'},

    {
      value: 45,
      label: 'Jul',
      spacing: 2,
      labelWidth: 30,
      labelTextStyle: {color: 'gray'},
      frontColor: 'red',
    },
    {value: 30, frontColor: 'green'},

    {
      value: 65,
      label: 'Aug',
      spacing: 2,
      labelWidth: 30,
      labelTextStyle: {color: 'gray'},
      frontColor: 'red',
    },
    {value: 30, frontColor: 'green'},

    {
      value: 65,
      label: 'Sep',
      spacing: 2,
      labelWidth: 30,
      labelTextStyle: {color: 'gray'},
      frontColor: 'red',
    },
    {value: 30, frontColor: 'green'},

    {
      value: 65,
      label: 'Oct',
      spacing: 2,
      labelWidth: 30,
      labelTextStyle: {color: 'gray'},
      frontColor: 'red',
    },
    {value: 30, frontColor: 'green'},

    {
      value: 65,
      label: 'Nov',
      spacing: 2,
      labelWidth: 30,
      labelTextStyle: {color: 'gray'},
      frontColor: 'red',
    },
    {value: 30, frontColor: 'green'},
    {
      value: 56,
      label: 'Dec',
      spacing: 2,
      labelWidth: 30,
      labelTextStyle: {color: 'gray'},
      frontColor: 'red',
    },
    {value: 30, frontColor: 'green'},
  ];

  return (
    <View style={styles.chartContainer}>
      {/* Filter and Labels container */}

      <View style={styles.filterLabelsContainer}>
        {/* Main view of income and expense label */}
        <View style={styles.incomeExpenseContainer}>
          {/* Inner view of income expense label */}
          <View style={styles.incomeLabelContainer}>
            <Text style={styles.labelText}>Income</Text>
            <SquareIcon name="square" color="green" size={20} />
          </View>
          <View style={styles.expenseLabelContainer}>
            <Text style={styles.labelText}>Expense</Text>
            <SquareIcon name="square" color="red" size={22} />
          </View>
        </View>
        {/* Filter icon */}
        <TouchableOpacity onPress={() => {}}>
          <FilterIcon
            style={styles.filterIcon}
            name="filter"
            size={35}
            color={Colors.black}
          />
        </TouchableOpacity>
      </View>

      {/* Chart */}
      <BarChart
        data={barData}
        width={width * 0.8}
        barWidth={9}
        spacing={24}
        hideRules={false}
        xAxisThickness={0}
        yAxisThickness={0}
        yAxisTextStyle={{color: Colors.black}}
        noOfSections={4}
        maxValue={100}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  chartContainer: {
    // flex: 1,
    alignSelf: 'center',
    backgroundColor: Colors.white,
    borderRadius: 10,
    paddingBottom: 20,

    shadowColor: 'black',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },

  filterLabelsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  incomeExpenseContainer: {
    flexDirection: 'row',
    marginLeft: '4%',
  },
  incomeLabelContainer: {
    flexDirection: 'row',
    marginRight: 10,
  },
  expenseLabelContainer: {
    flexDirection: 'row',
    marginRight: 10,
  },
  labelText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 15,
    color: Colors.black,
  },
  filterIcon: {
    marginTop: 8,
    marginRight: '4%',
    zIndex: 1,
  },
});

export default Chart;
