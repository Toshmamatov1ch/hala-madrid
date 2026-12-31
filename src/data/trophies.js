import Ychl from "../assets/ychl.svg";
import Copa from "../assets/copa.svg";
import FifaCup from "../assets/fifacup.svg";
import LaLiga from "../assets/laliga.svg";
import Real from "../assets/real.svg";
import SuperLaLigaCup from "../assets/superlaligacup.svg";
import UefaSuperCup from "../assets/ufasuperkubk.svg";

export const trophies = [
  {
    id: "ucl",
    count: "15x",
    name: "UEFA Champions League",
    lastWon: 2024,
    description:
      "Yevropaning eng nufuzli klublararo turniridagi mutlaq rekord.",
    image: Ychl,
  },
  {
    id: "laliga",
    count: "36x",
    name: "La Liga",
    lastWon: 2024,
    description: "Ispaniya chempionatidagi eng koʻp gʻalaba qozongan klub.",
    image: LaLiga,
  },
  {
    id: "copadelrey",
    count: "20x",
    name: "Copa del Rey",
    lastWon: 2023,
    description: "Ispaniya Qirol kubogi musobaqasidagi gʻalabalar.",
    image: Copa,
  },
  {
    id: "cwc",
    count: "5x",
    name: "FIFA Club World Cup",
    lastWon: 2022,
    description: "Klublar oʻrtasidagi jahon chempionati kuboklari.",
    image: FifaCup,
  },
  {
    id: "supercup-uefa",
    count: "6x",
    name: "UEFA Super Cup",
    lastWon: 2024,
    description: "Yevropa Superkubogi bahslaridagi zafarlar.",
    image: UefaSuperCup,
  },
  {
    id: "supercopa",
    count: "13x",
    name: "Supercopa de España",
    lastWon: 2024,
    description: "Ispaniya Superkubogi gʻalabalari.",
    image: SuperLaLigaCup,
  },
];
