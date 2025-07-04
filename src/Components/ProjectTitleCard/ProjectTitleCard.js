import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import EditIcon from 'react-native-vector-icons/dist/FontAwesome';
import {Colors} from '../../../assets/Colors/colors';

const ProjectTitle = () => {
  return (
    <View style={styles.projectCardContainer}>
      <View style={styles.title}>
        <Text style={styles.titleText}>Friends IT Solutions</Text>
        <TouchableOpacity>
          <EditIcon name="edit" size={23} color={Colors.blue} />
        </TouchableOpacity>
      </View>
      <Text>Friends IT Solutions</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  projectCardContainer: {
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
  title: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  titleText: {
    color: Colors.blue,
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 5,
  },
});

export default ProjectTitle;
