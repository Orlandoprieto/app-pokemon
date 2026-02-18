import { pokemons_favorites_preference } from "@constants/constants";
import { Pokemon } from "@modules/shared/domain/pokemon";
import AsyncStorage from "@react-native-async-storage/async-storage";

class PokemonFavoritesStorageRepository {
  private async save(data: Pokemon[]): Promise<void> {
    await AsyncStorage.setItem(pokemons_favorites_preference, JSON.stringify(data));
  }

  async getFavorites(): Promise<Pokemon[]> {
    try {
      const data = await AsyncStorage.getItem(pokemons_favorites_preference);
      return data ? (JSON.parse(data) as Pokemon[]) : [];
    } catch {
      return [];
    }
  }

  async addFavorite(pokemon: Pokemon): Promise<Pokemon[]> {
    try {
      const prev = await this.getFavorites();
      if (prev.some((p) => p.id === pokemon.id)) {
        return prev;
      }

      const updated = [...prev, pokemon];
      await this.save(updated);

      console.log("data guardada en favoritos");
      return updated;
    } catch {
      return await this.getFavorites();
    }
  }

  async removeFavorite(name: string): Promise<Pokemon[]> {
    try {
      const prev = await this.getFavorites();
      const updated = prev.filter((p) => p.name !== name);

      await this.save(updated);
      console.log("data eliminada en favoritos");
      return updated;
    } catch {
      return await this.getFavorites();
    }
  }
}

export default PokemonFavoritesStorageRepository;
