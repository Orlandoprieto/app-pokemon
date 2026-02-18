import { Pokemon } from "@modules/shared/domain/pokemon";

export default interface IPokemonDetailRepository {
  getPokemonsDetail: (name: string) => Promise<Pokemon>;
}
