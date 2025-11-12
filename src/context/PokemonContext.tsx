import React, {
  createContext,
  useState,
  useContext,
  useCallback,
  useMemo,
} from 'react';
import { PokemonDetail, PokemonContextState } from '../types';
import { fetchPokemonList, fetchPokemonDetail } from '../services/pokeapi';

const PokemonContext = createContext<PokemonContextState | undefined>(
  undefined,
);

export const PokemonProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [pokemonList, setPokemonList] = useState<PokemonDetail[]>([]); // Changed to PokemonDetail[]
  const [filteredPokemonList, setFilteredPokemonList] = useState<PokemonDetail[]>([]); // Changed to PokemonDetail[]
  const [selectedPokemon, setSelectedPokemon] = useState<PokemonDetail | null>(
    null,
  );
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const getPokemonList = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const listData = await fetchPokemonList();
      const detailedPokemonPromises = listData.results.map(pokemon =>
        fetchPokemonDetail(pokemon.name),
      );
      const detailedPokemonList = await Promise.all(detailedPokemonPromises);
      setPokemonList(detailedPokemonList);
      setFilteredPokemonList(detailedPokemonList);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch Pokemon list.');
    } finally {
      setLoading(false);
    }
  }, []);

  const getPokemonDetail = useCallback(
    async (idOrName: string) => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchPokemonDetail(idOrName);
        setSelectedPokemon(data);
      } catch (err: any) {
        setError(err.message || `Failed to fetch detail for ${idOrName}.`);
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const searchPokemon = useCallback(
    (query: string) => {
      if (!query) {
        setFilteredPokemonList(pokemonList);
        return;
      }
      const lowercasedQuery = query.toLowerCase();
      const filtered = pokemonList.filter(pokemon =>
        pokemon.name.toLowerCase().includes(lowercasedQuery),
      );
      setFilteredPokemonList(filtered);
    },
    [pokemonList],
  );

  const value = useMemo(
    () => ({
      pokemonList,
      filteredPokemonList,
      selectedPokemon,
      loading,
      error,
      getPokemonList,
      getPokemonDetail,
      searchPokemon,
    }),
    [
      pokemonList,
      filteredPokemonList,
      selectedPokemon,
      loading,
      error,
      getPokemonList,
      getPokemonDetail,
      searchPokemon,
    ],
  );

  return (
    <PokemonContext.Provider value={value}>{children}</PokemonContext.Provider>
  );
};

export const usePokemon = () => {
  const context = useContext(PokemonContext);
  if (context === undefined) {
    throw new Error('usePokemon must be used within a PokemonProvider');
  }
  return context;
};
