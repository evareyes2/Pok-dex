export interface PokemonShort {
  name: string;
  url: string;
}

export interface PokemonDetail {
  id: number;
  name: string;
  sprites: {
    front_default: string;
    other: { 'official-artwork': { front_default: string } };
  };
  abilities: { ability: { name: string } }[];
  types: { type: { name: string } }[];
  height: number;
  weight: number;
}