export interface IPokemonListItem {
  name: string;
  url: string;
}

export interface IPokemonsListResponse {
  next: string | null;
  results: IPokemonListItem[];
}

export interface IPokemonsListTypeResponse {
  pokemon: {
    pokemon: IPokemonListItem;
  }[];
}
