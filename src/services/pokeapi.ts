import { PokemonListResponse, PokemonDetail } from '../types';

const BASE_URL = 'https://pokeapi.co/api/v2';

export const fetchPokemonList = async (limit: number = 151): Promise<PokemonListResponse> => {
  try {
    const response = await fetch(`${BASE_URL}/pokemon?limit=${limit}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data: PokemonListResponse = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching Pokemon list:', error);
    throw error;
  }
};

export const fetchPokemonDetail = async (idOrName: string): Promise<PokemonDetail> => {
  try {
    const response = await fetch(`${BASE_URL}/pokemon/${idOrName.toLowerCase()}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data: PokemonDetail = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching Pokemon detail for ${idOrName}:`, error);
    throw error;
  }
};
