import { site } from "#src/app/site.ts";
import tokens from "#src/dk/tokens.json";

export const siteName = `DK ${site.brand.product}`;

export const palette = {
  light: tokens.color.light,
  dark: tokens.color.dark,
  app: tokens.apps[site.brand.color],
};
