import { Pokemon } from "@modules/shared/domain/pokemon";
import { PokemonType } from "@modules/shared/domain/pokemon-type";
import { AxiosInstance } from "axios";
import {
  IPokemonsListResponse,
  IPokemonsListTypeResponse,
} from "../domain/pokemon-list-reponse";
import IPokemonListRepository from "../domain/pokemon-list-repository";

class PokemonListRepositoryApi implements IPokemonListRepository {
  private apiClient: AxiosInstance;
  constructor(apiClient: AxiosInstance) {
    this.apiClient = apiClient;
  }
  async getPokemonsByType(
    type: PokemonType,
  ): Promise<IPokemonsListTypeResponse> {
    const response = await this.apiClient.get("type/" + type);
    return response.data;
  }

  async getPokemons(
    limit: number,
    offset: number,
  ): Promise<IPokemonsListResponse> {
    const response = await this.apiClient.get("pokemon", {
      params: { limit, offset },
    });
    return response.data;
  }

  async getPokemonsDetail(name: string): Promise<Pokemon> {
    const response = await this.apiClient.get("pokemon/" + name);
    return response.data;
  }
}

export default PokemonListRepositoryApi;
