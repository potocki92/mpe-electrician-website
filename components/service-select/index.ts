import { ServiceSelectRoot as Root } from "./Select";
import { List } from "./List";
import { Trigger } from "./Trigger";
import { SectionTooltip } from "./Tooltip";
import { ServiceBadge } from "./Badge";
import { SectionLabel } from "./Label";
import { Item } from "./Item";
import { Banner } from "./Banner";
import { CheckIcon } from "./CheckIcon";

export const ServiceSelect = Object.assign(Root, {
  List,
  Badge: ServiceBadge,
  Banner,
  Label: SectionLabel,
  Trigger,
  Tooltip: SectionTooltip,
  Item,
  SectionTooltip,
  CheckIcon,
});
