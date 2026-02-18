import { Pokemon } from "@modules/shared/domain/pokemon";
import { AxiosInstance } from "axios";
import IPokemonDetailRepository from "../domain/pokemon-detail-repository";

class PokemonDetailsRepositoryApi implements IPokemonDetailRepository {
  private apiClient: AxiosInstance;
  constructor(apiClient: AxiosInstance) {
    this.apiClient = apiClient;
  }
  async getPokemonsDetail(name: string): Promise<Pokemon> {
    const response = await this.apiClient.get("pokemon/" + name);
    return response.data;
  }
}

export default PokemonDetailsRepositoryApi;
