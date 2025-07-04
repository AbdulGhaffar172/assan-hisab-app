import {Text, SafeAreaView, StyleSheet} from 'react-native';
import {React, useState, useRef} from 'react';
import {Colors} from '../../../assets/Colors/colors';
import ProjectTitleCard from '../../Components/ProjectTitleCard/ProjectTitleCard';
import ClosingBalance from '../../Components/ClosingBalance/ClosingBalance';
import PlusButton from '../../Components/PlusIcon/PlusIcon';
import Header from '../../Components/BottomScreensHeader/BottomScreensHeader';

const CashBook = ({navigation}) => {
  return (
    <SafeAreaView style={{flex: 1}}>
      <Header navigation={navigation} title="CashBook" />
      {/* =================== Project Title ====================== */}
      <ProjectTitleCard />
      {/* ===================== Closing Balances ============= */}

      <Text
        style={[
          styles.TitleText,
          {marginLeft: '5%', textAlign: 'left', marginTop: '5%'},
        ]}>
        Closing Balance
      </Text>

      <ClosingBalance />

      {/* ============ PLUS ICON ============== */}

      <PlusButton navigation={navigation} navigateTo={'AddIncome'} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  HeaderContainer: {
    width: '90%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignSelf: 'center',
    paddingTop: '6%',
    alignItems: 'center',
  },

  UserImage: {
    height: 55,
    width: 55,
    borderRadius: 35,
    marginRight: '1%',
    borderColor: 'white',
    borderWidth: 3,
    borderColor: 'white',
  },

  ScreenTitle: {
    color: 'white',
    fontSize: 23,
    fontWeight: 'bold',
  },

  ProjectCardContainer: {
    width: '90%',
    alignSelf: 'center',
    justifyContent: 'center',
    marginTop: '12%',
    backgroundColor: 'white',
    borderRadius: 10,
    paddingVertical: 20,
    paddingHorizontal: 15,

    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },

  Title: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  TitleText: {
    color: Colors.blue,
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 5,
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

    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },

  ImageContainer: {
    backgroundColor: Colors.blue,
    paddingVertical: 20,
    paddingHorizontal: 15,
    marginRight: 12,
    borderRadius: 10,
  },

  PlusContainer: {
    position: 'absolute',
    bottom: '16%',
    right: 20,
    backgroundColor: Colors.blue,
    borderRadius: 28,
    padding: 8,
  },
});

export default CashBook;
