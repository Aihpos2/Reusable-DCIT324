import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import WorkoutListScreen from './screens/WorkoutListScreen';
import WorkoutDetailsScreen from './screens/WorkoutDetailsScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Workout List"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#4A90E2',
          },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen
          name="Workout List"
          component={WorkoutListScreen}
          options={{
            title: 'Workout App',
          }}
        />

        <Stack.Screen
          name="Workout Details"
          component={WorkoutDetailsScreen}
          options={{
            title: 'Workout Details',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}