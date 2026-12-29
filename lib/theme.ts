import { createTheme } from "@gympass/yoga";

export const brandTheme = createTheme((tokens) => ({
  colors: {
    primary: tokens.colors.hope,
    secondary: tokens.colors.stamina,
  },
}));
