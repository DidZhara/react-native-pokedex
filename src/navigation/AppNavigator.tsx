import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { RootStackParamList, AuthStackParamList, AppTabParamList, PokedexStackParamList } from './types';
import PokedexScreen from '../screens/PokedexScreen';
import PokemonDetailScreen from '../screens/PokemonDetailScreen';
import InitialScreen from '../screens/InitialScreen';
import LoginScreen from '../screens/LoginScreen';
import RegistrationScreen from '../screens/RegistrationScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { useAuth } from '../context/AuthContext';

const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const AppTab = createBottomTabNavigator<AppTabParamList>();
const RootStack = createNativeStackNavigator<RootStackParamList>();
const PokedexStack = createNativeStackNavigator<PokedexStackParamList>();

const AuthNavigator = () => {
  return (
    <AuthStack.Navigator initialRouteName="Initial">
      <AuthStack.Screen name="Initial" component={InitialScreen} options={{ headerShown: false }} />
      <AuthStack.Screen name="Login" component={LoginScreen} options={{ title: 'Login' }} />
      <AuthStack.Screen name="Register" component={RegistrationScreen} options={{ title: 'Register' }} />
    </AuthStack.Navigator>
  );
};

const PokedexStackNavigator = () => {
  return (
    <PokedexStack.Navigator initialRouteName="Pokedex">
      <PokedexStack.Screen
        name="Pokedex"
        component={PokedexScreen}
        options={{ title: 'Pokédex' }}
      />
      <PokedexStack.Screen
        name="PokemonDetail"
        component={PokemonDetailScreen}
        options={{ title: '' }}
      />
    </PokedexStack.Navigator>
  );
};

const AppTabNavigator = () => {
  return (
    <AppTab.Navigator
      screenOptions={{
        tabBarLabelStyle: { fontSize: 16 },
      }}
    >
      <AppTab.Screen
        name="PokedexTab"
        component={PokedexStackNavigator}
        options={{
          headerShown: false,
          title: 'Pokédex',
          tabBarIcon: () => null,
        }}
      />
      <AppTab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          title: 'Profile',
          tabBarIcon: () => null,
        }}
      />
    </AppTab.Navigator>
  );
};

const AppNavigator = () => {
  const { user } = useAuth();

  return (
    <NavigationContainer>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          <RootStack.Screen name="App" component={AppTabNavigator} />
        ) : (
          <RootStack.Screen name="Auth" component={AuthNavigator} />
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
