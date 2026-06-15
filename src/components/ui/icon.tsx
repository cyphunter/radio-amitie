import {
  Coffee,
  Newspaper,
  Mic,
  Flame,
  Lightbulb,
  Music,
  Disc3,
  Globe,
  Users,
  MapPin,
  Megaphone,
  Radio,
  Presentation,
  Headphones,
  type LucideIcon,
} from "lucide-react";

/** Table nom → composant lucide, pour piloter les icônes depuis les data. */
const ICONS: Record<string, LucideIcon> = {
  coffee: Coffee,
  newspaper: Newspaper,
  mic: Mic,
  flame: Flame,
  lightbulb: Lightbulb,
  music: Music,
  disc: Disc3,
  globe: Globe,
  users: Users,
  "map-pin": MapPin,
  megaphone: Megaphone,
  radio: Radio,
  presentation: Presentation,
  headphones: Headphones,
};

export function Icon({
  name,
  className,
  strokeWidth = 1.75,
}: {
  name: string;
  className?: string;
  strokeWidth?: number;
}) {
  const Cmp = ICONS[name] ?? Radio;
  return <Cmp className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
