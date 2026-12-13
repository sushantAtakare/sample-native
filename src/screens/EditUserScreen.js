import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

const EditUserScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Edit User (PUT)</Text>
      <Text style={styles.message}>
        PUT will be connected to the users API in the next step.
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

export default EditUserScreen;
