import { red } from "./red";
import { pink } from "./pink";
import { cyan } from "./cyan";
import { blue } from "./blue";
import { zinc } from "./zinc";
import { green } from "./green";
import { purple } from "./purple";
import { yellow } from "./yellow";

export const commonColors = {
  red,
  pink,
  cyan,
  zinc,
  blue,
  green,
  purple,
  yellow,
  white: "#ffffff",
  black: "#000000",
};

export type CommonColors = typeof commonColors;
