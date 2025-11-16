import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { PokemonDetailScreenProps } from '../navigation/types';
import { usePokemon } from '../context/PokemonContext';
import { PokemonTypeColors } from '../styles/pokemonTypeColors';

const PokemonDetailScreen: React.FC = () => {
  const route = useRoute<PokemonDetailScreenProps['route']>();
  const navigation = useNavigation();
  const { pokemonName } = route.params;
  const { selectedPokemon, loading, error, getPokemonDetail, resetSelectedPokemon } = usePokemon();

  useEffect(() => {
    getPokemonDetail(pokemonName);

    const unsubscribe = navigation.addListener('blur', () => {
      resetSelectedPokemon();
    });

    return unsubscribe;
  }, [getPokemonDetail, pokemonName, navigation, resetSelectedPokemon]);

  const pokemonId = selectedPokemon?.id;
  const primaryType = selectedPokemon?.types[0]?.type.name || 'normal';
  const backgroundColor = PokemonTypeColors[primaryType] || '#ccc';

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

  if (!selectedPokemon) {
    return (
      <View style={styles.centered}>
        <Text>No Pokemon data available.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.scrollView} contentContainerStyle={styles.container}>
      <View style={styles.topSection}>
        <View style={[styles.pokemonImagePlaceholder, { backgroundColor }]}>
          <Text style={styles.pokemonIdText}>{pokemonId}</Text>
        </View>
        
        <View style={styles.infoSection}>
          <Text style={styles.pokemonName}>{selectedPokemon.name}</Text>
          <Text style={styles.detailText}>Id: {selectedPokemon.id}</Text>
          <Text style={styles.detailText}>
            Types: {selectedPokemon.types.map(typeInfo => typeInfo.type.name).join(', ')}
          </Text>
        </View>
      </View>

      <View style={styles.bottomInfoSection}>
        <Text style={styles.detailTextBold}>Height: <Text style={styles.detailText}>{selectedPokemon.height}</Text></Text>
        <Text style={styles.detailTextBold}>Weight: <Text style={styles.detailText}>{selectedPokemon.weight}</Text></Text>
        <Text style={styles.detailTextBold}>Base exp: <Text style={styles.detailText}>{selectedPokemon.base_experience}</Text></Text>
      </View>

      <View style={styles.statsSection}>
        <Text style={styles.statsHeader}>Stats:</Text>
        {selectedPokemon.stats.map(statInfo => (
          <Text key={statInfo.stat.name} style={styles.statText}>
            {statInfo.stat.name.toUpperCase()}: {statInfo.base_stat}
          </Text>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flexGrow: 1,
    padding: 16,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  topSection: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  pokemonImagePlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 12,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  pokemonIdText: {
    color: '#fff',
    fontSize: 48,
    fontWeight: 'bold',
  },
  infoSection: {
    flex: 1,
    justifyContent: 'center',
  },
  pokemonName: {
    fontSize: 24,
    fontWeight: 'bold',
    textTransform: 'capitalize',
    marginBottom: 8,
  },
  detailText: {
    fontSize: 16,
    marginBottom: 4,
    color: '#333',
  },
  detailTextBold: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#000',
  },
  bottomInfoSection: {
    marginBottom: 20,
  },
  statsSection: {
    marginTop: 10,
  },
  statsHeader: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#000',
  },
  statText: {
    fontSize: 16,
    marginBottom: 4,
    color: '#333',
  },
  errorText: {
    color: 'red',
    fontSize: 16,
  },
});

export default PokemonDetailScreen;
