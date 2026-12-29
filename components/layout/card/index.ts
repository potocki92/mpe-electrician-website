import { CardDescription } from "./ui/card-description";
import { CardIcon } from "./ui/card-icon";
import { CardTitle } from "./ui/card-title";

import { Card as CardRoot } from "./card";

export const Card = Object.assign(CardRoot, {
  Title: CardTitle,
  Description: CardDescription,
  Icon: CardIcon,
});

export { CardDescription, CardIcon, CardTitle };
