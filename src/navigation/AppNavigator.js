import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MoviesListScreen from '../screen/MoviesListScreen';
import MovieDetailScreen from '../screen/MovieDetailScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="MoviesList"
        component={MoviesListScreen}
        options={{ title: 'Popular Movies' }}
      />
      <Stack.Screen
        name="MovieDetail"
        component={MovieDetailScreen}
        options={{ title: 'Movie Details' }}
      />
    </Stack.Navigator>
  );
}
