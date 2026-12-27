import {
  BadgeCheck,
  BarChart3,
  Calculator,
  ClipboardCheck,
  MessagesSquare,
  Mic,
  Presentation,
  Search,
  UserCog,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { ProgrammeIconName } from "../../data/programmes";

const icons: Record<ProgrammeIconName, LucideIcon> = {
  analyse: BarChart3,
  communicate: MessagesSquare,
  lead: Users,
  research: Search,
  finance: Calculator,
  people: UserCog,
  exam: ClipboardCheck,
  viva: Mic,
  practical: Presentation,
};

export default function ProgrammeIcon({
  name,
  className,
}: {
  name: ProgrammeIconName;
  className?: string;
}) {
  // An unknown key can only come from API data; show a neutral icon for it.
  const Icon = icons[name] ?? BadgeCheck;
  return <Icon className={className} aria-hidden="true" />;
}
