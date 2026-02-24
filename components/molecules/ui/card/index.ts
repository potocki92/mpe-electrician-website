import { CardDescription } from "@/components/atoms/ui/card/CardDescription";
import { CardIcon } from "@/components/atoms/ui/card/CardIcon";
import { CardTitle } from "@/components/atoms/ui/card/CardTitle";

import { Card as CardRoot } from "./Card";

export const Card = Object.assign(CardRoot, {
  Title: CardTitle,
  Description: CardDescription,
  Icon: CardIcon,
});

export { CardDescription, CardIcon, CardTitle };
