import React, {useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import ShowIcon from 'react-native-vector-icons/dist/Entypo';
import {Colors} from '../../../assets/Colors/colors';

const PayableReceivableCard = ({title, backgroundColor}) => {
  const [showHide, setShowHide] = useState(false);

  return (
    <View style={[styles.outerContainer, {backgroundColor}]}>
      <View style={styles.innerContainer}>
        <View style={styles.contentContainer}>
          <Text style={styles.headingText}>{title}</Text>
          <TouchableOpacity onPress={() => setShowHide(!showHide)}>
            {showHide ? (
              <ShowIcon name="eye" size={25} color={Colors.black} />
            ) : (
              <ShowIcon name="eye-with-line" size={25} color={Colors.black} />
            )}
          </TouchableOpacity>
        </View>
        {showHide ? (
          <Text style={styles.subHeading}>Rs 20,000/-</Text>
        ) : (
          <Text style={styles.subHeading}>**********</Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    width: '48%',
    borderRadius: 5,
    marginVertical: '5%',
  },
  innerContainer: {
    backgroundColor: Colors.white,
    width: '94%',
    borderBottomRightRadius: 5,
    borderTopRightRadius: 5,
    alignSelf: 'flex-end',
    paddingVertical: 25,
    paddingHorizontal: 10,

    shadowColor: 'black',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  contentContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  headingText: {
    fontSize: 19,
    fontWeight: 'bold',
    color: Colors.black,
  },
  subHeading: {
    marginTop: '2%',
    fontSize: 18,
    color: Colors.black,
  },
});

export default PayableReceivableCard;
