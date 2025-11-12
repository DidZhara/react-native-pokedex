import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Pokedex: undefined;
  PokemonDetail: { pokemonName: string };
};

export type PokedexScreenProps = NativeStackScreenProps<RootStackParamList, 'Pokedex'>;
export type PokemonDetailScreenProps = NativeStackScreenProps<RootStackParamList, 'PokemonDetail'>;
