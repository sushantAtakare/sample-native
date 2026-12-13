import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

const CreateUserScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Create User</Text>
      <Text style={styles.message}>
        POST will be connected to the users API in the next step.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 20,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 12,
  },
  message: {
    fontSize: 15,
    color: '#6B7280',
    lineHeight: 22,
  },
});

export default CreateUserScreen;
