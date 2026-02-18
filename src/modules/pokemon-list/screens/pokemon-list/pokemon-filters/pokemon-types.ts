import { PokemonType } from "@modules/shared/domain/pokemon-type";

export type PokemonTypeFilter = PokemonType | "all";

type PokemonTypeItem = { name: string; type: PokemonTypeFilter };

const typeNames = [
  "All",
  "Normal",
  "Fighting",
  "Flying",
  "Poison",
  "Ground",
  "Rock",
  "Bug",
  "Ghost",
  "Steel",
  "Fire",
  "Water",
  "Grass",
  "Electric",
  "Psychic",
  "Ice",
  "Dragon",
  "Dark",
  "Fairy",
  "Stellar",
  "Unknown",
] as const;

export const pokemonTypes: PokemonTypeItem[] = typeNames.map((name) => ({
  name,
  type: name.toLowerCase() as PokemonType,
}));
