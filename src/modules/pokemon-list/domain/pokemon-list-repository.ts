import { Pokemon } from "@modules/shared/domain/pokemon";
import { PokemonType } from "@modules/shared/domain/pokemon-type";
import {
  IPokemonsListResponse,
  IPokemonsListTypeResponse,
} from "./pokemon-list-reponse";

export default interface IPokemonListRepository {
  getPokemons: (
    limit: number,
    offset: number,
  ) => Promise<IPokemonsListResponse>;

  getPokemonsByType: (type: PokemonType) => Promise<IPokemonsListTypeResponse>;

  getPokemonsDetail: (name: string) => Promise<Pokemon>;
}
