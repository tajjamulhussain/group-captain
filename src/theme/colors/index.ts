import { commonColors } from "./common";
import { semanticColors } from "./semantic";

export {
  type BaseColors,
  type ColorScale,
  type ThemeColors,
  type SemanticBaseColors,
} from "./types";

const colors = {
  ...commonColors,
  ...semanticColors,
};

export { colors, commonColors, semanticColors };
