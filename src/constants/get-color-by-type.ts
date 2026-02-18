import { PokemonType } from "../modules/shared/domain/pokemon-type";

const OPACITY = 0.6;

export const getColorByType: Record<PokemonType, string> = {
  normal: `rgba(168, 167, 122, ${OPACITY})`,
  fighting: `rgba(194, 46, 40, ${OPACITY})`,
  flying: `rgba(169, 143, 243, ${OPACITY})`,
  poison: `rgba(163, 62, 161, ${OPACITY})`,
  ground: `rgba(226, 191, 101, ${OPACITY})`,
  rock: `rgba(182, 161, 54, ${OPACITY})`,
  bug: `rgba(166, 185, 26, ${OPACITY})`,
  ghost: `rgba(115, 87, 151, ${OPACITY})`,
  steel: `rgba(183, 183, 206, ${OPACITY})`,
  fire: `rgba(238, 129, 48, ${OPACITY})`,
  water: `rgba(99, 144, 240, ${OPACITY})`,
  grass: `rgba(122, 199, 76, ${OPACITY})`,
  electric: `rgba(247, 208, 44, ${OPACITY})`,
  psychic: `rgba(249, 85, 135, ${OPACITY})`,
  ice: `rgba(150, 217, 214, ${OPACITY})`,
  dragon: `rgba(111, 53, 252, ${OPACITY})`,
  dark: `rgba(112, 87, 70, ${OPACITY})`,
  fairy: `rgba(214, 133, 173, ${OPACITY})`,
  stellar: `rgba(158, 158, 158, ${OPACITY})`,
  unknown: `rgba(189, 189, 189, ${OPACITY})`,
};
