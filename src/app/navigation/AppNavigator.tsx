// src/navigation/AppNavigator.tsx
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../../screens/HomeScreen';
import AboutScreen from '../../screens/AboutScreen';
import NotesScreen from '../../screens/NotesScreen';

// Типы для TypeScript
export type RootStackParamList = {
  Home: undefined;
  About: undefined;
  Notes: undefined
};

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: {
          backgroundColor: '#f4511e',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Главная',
          // Или кастомный header
          // header: () => <CustomHeader title="Главная" />,
        }}
      />

      <Stack.Screen
        name="Notes"
        component={NotesScreen}
        options={{
          title: 'Заметки',
          // Или кастомный header
          // header: () => <CustomHeader title="Главная" />,
        }}
      />

      <Stack.Screen
        name="About"
        component={AboutScreen}
        options={{
          title: 'О приложении',
        }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;
