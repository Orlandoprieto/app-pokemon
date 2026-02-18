import DataGroup from "@components/molecules/data-group/data-group";
import MetricGroup from "@components/molecules/metric-group/metric-group";
import { Pokemon } from "@modules/shared/domain/pokemon";
import { View } from "react-native";
import { styles } from "./styles";

interface InfoDetailProps {
  pokemon: Pokemon;
}

const InfoDetail = ({ pokemon }: InfoDetailProps) => {
  const types = pokemon.types.map((t) => t.type.name).join(", ");
  const abilities = pokemon.abilities.map((a) => a.ability.name).join(", ");
  const moves = pokemon.moves.slice(0, 15);
  const stats = pokemon.stats;

  return (
    <View style={styles.container}>
      <DataGroup>
        <DataGroup.Title>About</DataGroup.Title>

        <DataGroup.Item name="Specie" value={types} />
        <DataGroup.Item name="Height" value={String(pokemon.height)} />
        <DataGroup.Item name="Weight" value={String(pokemon.weight)} />
        <DataGroup.Item name="Abilities" value={abilities} />
      </DataGroup>

      <MetricGroup>
        <MetricGroup.Title>Base Stats</MetricGroup.Title>

        {stats.map((stat) => (
          <MetricGroup.Item
            key={stat.stat.name}
            name={stat.stat.name}
            value={stat.base_stat}
          />
        ))}
      </MetricGroup>

      <DataGroup>
        <DataGroup.Title>Moves</DataGroup.Title>

        {moves.map((move, index) => (
          <DataGroup.Item
            key={move.move.name}
            name={`move ${index + 1}`}
            value={move.move.name}
          />
        ))}
      </DataGroup>
    </View>
  );
};

export default InfoDetail;
