import { BookOpen, CalendarDays, Clock, Flame, Globe, Languages, Moon, Shapes, Sunrise, Target, Trophy, Zap } from "lucide-react";
import type { BadgeIcon, LearnerBadge } from "@/lib/badges";

const ICONS: Record<BadgeIcon, typeof Flame> = {
  flame: Flame, zap: Zap, book: BookOpen, target: Target, globe: Globe, shapes: Shapes,
  clock: Clock, goal: Trophy, words: Languages, sunrise: Sunrise, moon: Moon, calendar: CalendarDays,
};

/** A badge drawn as one of the site's letter tiles, with its level. */
export function BadgeArt({ badge, size = 96 }: { badge: Pick<LearnerBadge, "icon" | "color" | "level" | "tiers">; size?: number }) {
  const Icon = ICONS[badge.icon];
  return (
    <span className={`bdg-art ${badge.level ? "" : "off"}`} style={{ "--b": badge.color, width: size, height: size, fontSize: size } as React.CSSProperties} aria-hidden>
      <Icon size={size * 0.48} strokeWidth={2.3} />
      {badge.level > 0 && badge.tiers.length > 1 && size >= 80 && <span className="bdg-lv">{badge.level}</span>}
    </span>
  );
}

export function BadgeCard({ badge: b }: { badge: LearnerBadge }) {
  const goal = b.next ?? b.tiers[b.tiers.length - 1];
  const value = Math.min(b.value, goal);
  return (
    <li className="bdg" style={{ "--b": b.color } as React.CSSProperties}>
      <BadgeArt badge={b} />
      <h3>{b.title}</h3>
      <p>{b.text}</p>
      <span className="bar" role="progressbar" aria-label={`${b.title} progress`} aria-valuemin={0} aria-valuemax={goal} aria-valuenow={value}>
        <i style={{ width: `${(value / goal) * 100}%` }} />
      </span>
      <small>
        {b.next === null ? "Complete" : `${value.toLocaleString("en")} / ${goal.toLocaleString("en")} ${b.unit}`}
        {b.tiers.length > 1 && ` · Level ${b.level} of ${b.tiers.length}`}
      </small>
    </li>
  );
}
