import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { PokedexScreenProps } from '../navigation/types';
import { usePokemon } from '../context/PokemonContext';
import { PokemonTypeColors } from '../styles/pokemonTypeColors';

const PokedexScreen: React.FC = () => {
  const navigation = useNavigation<PokedexScreenProps['navigation']>();
  const {
    filteredPokemonList,
    loading,
    error,
    getPokemonList,
    searchPokemon,
  } = usePokemon();
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    getPokemonList();
  }, [getPokemonList]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    searchPokemon(query);
  };

  const renderPokemonItem = ({ item }: { item: any }) => {
    const pokemonId = item.id;
    const primaryType = item.types[0]?.type.name || 'normal';
    const backgroundColor = PokemonTypeColors[primaryType] || '#ccc';

    return (
      <TouchableOpacity
        style={styles.pokemonItem}
        onPress={() =>
          navigation.navigate('PokemonDetail', { pokemonName: item.name })
        }>
        <View style={[styles.pokemonImagePlaceholder, { backgroundColor }]}>
          <Text style={styles.pokemonIdText}>{pokemonId}</Text>
        </View>
        <Text style={styles.pokemonName}>
          {pokemonId}. {item.name}
        </Text>
      </TouchableOpacity>
    );
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Pokédex</Text>
      <TextInput
        style={styles.searchInput}
        placeholder="Search"
        value={searchQuery}
        onChangeText={handleSearch}
      />
      <FlatList
        data={filteredPokemonList}
        keyExtractor={item => item.name}
        renderItem={renderPokemonItem}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f0f0f0',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'red',
    textAlign: 'center',
    marginBottom: 20,
  },
  searchInput: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 20,
    backgroundColor: '#fff',
  },
  pokemonItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  pokemonImagePlaceholder: {
    width: 50,
    height: 50,
    marginRight: 10,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pokemonIdText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  pokemonName: {
    fontSize: 18,
    fontWeight: 'bold',
    textTransform: 'capitalize',
  },
  errorText: {
    color: 'red',
    fontSize: 16,
  },
  listContent: {
    paddingBottom: 20,
  },
});

export default PokedexScreen;
