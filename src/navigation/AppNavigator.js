import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import CreateUserScreen from '../screens/CreateUserScreen';
import EditUserScreen from '../screens/EditUserScreen';
import PatchUserScreen from '../screens/PatchUserScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#2563EB',
          },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{title: 'Users'}}
        />

        <Stack.Screen
          name="CreateUser"
          component={CreateUserScreen}
          options={{title: 'Create User'}}
        />

        <Stack.Screen
          name="EditUser"
          component={EditUserScreen}
          options={{title: 'Edit User (PUT)'}}
        />

        <Stack.Screen
          name="PatchUser"
          component={PatchUserScreen}
          options={{title: 'Update User (PATCH)'}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
