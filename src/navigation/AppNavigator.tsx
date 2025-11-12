import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import PokedexScreen from '../screens/PokedexScreen';
import PokemonDetailScreen from '../screens/PokemonDetailScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Pokedex">
        <Stack.Screen
          name="Pokedex"
          component={PokedexScreen}
          options={{ title: 'Pokédex' }}
        />
        <Stack.Screen
          name="PokemonDetail"
          component={PokemonDetailScreen}
              options={{
      title: ''
    }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
