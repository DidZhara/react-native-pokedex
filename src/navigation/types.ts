import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export type AuthStackParamList = {
  Initial: undefined;
  Login: undefined;
  Register: undefined;
};

export type AppTabParamList = {
  PokedexTab: undefined;
  ProfileTab: undefined;
};

export type RootStackParamList = {
  Auth: undefined;
  App: undefined;
};

export type PokedexStackParamList = {
  Pokedex: undefined;
  PokemonDetail: { pokemonName: string };
};

export type InitialScreenProps = NativeStackScreenProps<AuthStackParamList, 'Initial'>;
export type LoginScreenProps = NativeStackScreenProps<AuthStackParamList, 'Login'>;
export type RegisterScreenProps = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export type PokedexScreenProps = NativeStackScreenProps<PokedexStackParamList, 'Pokedex'>;
export type PokemonDetailScreenProps = NativeStackScreenProps<PokedexStackParamList, 'PokemonDetail'>;

export type ProfileScreenProps = NativeStackScreenProps<AppTabParamList, 'ProfileTab'>;
