import { PokemonType } from "./pokemon-type";

export interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: PokemonSprites;
  types: IPokemonType[];
  stats: PokemonStat[];
  abilities: PokemonAbilities[];
  moves: IPokemonMove[];
}

interface PokemonSprites {
  other: {
    dream_world: {
      front_default: string;
    };
  };
}

export interface IPokemonMove {
  move: NamedApiResource<string>;
}

export interface IPokemonType {
  slot: number;
  type: NamedApiResource<PokemonType>;
}

export interface PokemonStat {
  base_stat: number;
  effort: number;
  stat: NamedApiResource<string>;
}

export interface PokemonAbilities {
  ability: NamedApiResource<string>;
}

interface NamedApiResource<T> {
  name: T;
  url: string;
}
