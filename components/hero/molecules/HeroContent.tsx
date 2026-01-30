import {
  HeroAccentText,
  HeroCta,
  HeroDescription,
  HeroEyebrow,
  HeroHeading,
  HeroLocationBadge,
} from "@/components/hero/atoms";
import { HERO_CONTENT } from "@/constants/hero";

interface HeroContentProps {
  onActionClick: () => void;
}

export const HeroContent = ({ onActionClick }: HeroContentProps) => (
  <header className="max-w-3xl w-full flex flex-col items-start text-left gap-8 md:gap-10">
    <div className="space-y-6">
      <HeroLocationBadge>{HERO_CONTENT.location}</HeroLocationBadge>
      <HeroHeading>
        {HERO_CONTENT.titleMain}
        <span className="block text-yellow-500 mt-2">
          {HERO_CONTENT.titleAccent}
        </span>
      </HeroHeading>
      <HeroAccentText>{HERO_CONTENT.descriptionMain}</HeroAccentText>
    </div>

    <div className="space-y-6 max-w-xl">
      <div className="space-y-3">
        <HeroEyebrow>{HERO_CONTENT.badgeText}</HeroEyebrow>
        <HeroDescription>{HERO_CONTENT.descriptionSub}</HeroDescription>
      </div>
    </div>

    <HeroCta
      label={HERO_CONTENT.ctaText}
      subLabel={HERO_CONTENT.ctaSubText}
      onClick={onActionClick}
    />
  </header>
);
