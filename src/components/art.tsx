// Free art used across the app.
//   Doodles: Open Doodles by Pablo Stanley (CC0), recoloured to the app's navy + sky.
//   Avatars: Open Peeps by Pablo Stanley (CC0), rendered with DiceBear.
//   Icons:   Lucide (ISC). These replace the emoji the interface used before.
import { Fragment, type ReactNode } from "react";
import { AlertTriangle, Check, Crown, Fish, Glasses, GraduationCap, PartyPopper, Turtle, Snowflake, Sparkles, Star, Volume2, type LucideIcon } from "lucide-react";
const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

import clumsy from "@/assets/doodles/clumsy.svg";
import coffee from "@/assets/doodles/coffee.svg";
import dancing from "@/assets/doodles/dancing.svg";
import jumping from "@/assets/doodles/jumping.svg";
import laying from "@/assets/doodles/laying.svg";
import loving from "@/assets/doodles/loving.svg";
import meditating from "@/assets/doodles/meditating.svg";
import plant from "@/assets/doodles/plant.svg";
import readingSide from "@/assets/doodles/reading-side.svg";
import running from "@/assets/doodles/running.svg";
import reading from "@/assets/doodles/reading.svg";
import sittingReading from "@/assets/doodles/sitting-reading.svg";
import sitting from "@/assets/doodles/sitting.svg";
import unboxing from "@/assets/doodles/unboxing.svg";

import ara from "@/assets/avatars/ara.svg";
import dae from "@/assets/avatars/dae.svg";
import eun from "@/assets/avatars/eun.svg";
import ho from "@/assets/avatars/ho.svg";
import hyun from "@/assets/avatars/hyun.svg";
import jun from "@/assets/avatars/jun.svg";
import lena from "@/assets/avatars/lena.svg";
import minji from "@/assets/avatars/minji.svg";
import sam from "@/assets/avatars/sam.svg";
import sora from "@/assets/avatars/sora.svg";
import tae from "@/assets/avatars/tae.svg";
import yuna from "@/assets/avatars/yuna.svg";

// Next.js gives { src }, Vite gives the URL itself.
type Asset = string | { src: string };
const url = (a: Asset) => (typeof a === "string" ? a : a.src);

const DOODLES = {
  clumsy, coffee, dancing, jumping, laying, loving, meditating, plant, reading, "reading-side": readingSide, running, "sitting-reading": sittingReading, sitting, unboxing,
} satisfies Record<string, Asset>;
/** The bare drawing, for panels that are light in both themes. */
export function DoodleArt({ name, className }: { name: DoodleName; className?: string }) {
  return <img src={url(DOODLES[name])} alt="" className={className} draggable={false} />;
}
export type DoodleName = keyof typeof DOODLES;

/** A hand-drawn illustration, straight on the page. Dark mode puts it on a light sheet so the navy ink reads. */
export function Doodle({ name, className }: { name: DoodleName; className?: string }) {
  return (
    <div className={cn("dark:rounded-xl dark:bg-[#dcecf9] dark:p-3", className)}>
      <img src={url(DOODLES[name])} alt="" className="h-full w-full object-contain" draggable={false} />
    </div>
  );
}

const AVATARS: Asset[] = [ara, dae, eun, ho, hyun, jun, lena, minji, sam, sora, tae, yuna];

/** Open Peeps face picked from the person's name, so it stays the same everywhere. */
export function PeepAvatar({ seed, className, size }: { seed: string; className?: string; size?: number }) {
  let h = 0;
  for (const ch of seed || "Learner") h = (h * 31 + ch.codePointAt(0)!) >>> 0;
  return <img src={url(AVATARS[h % AVATARS.length])} alt="" width={size} height={size} className={cn("rounded-full", className)} draggable={false} />;
}

/** Fish Coin icon (replaces the 🐟 emoji). */
export function Coin({ size = 16, className }: { size?: number; className?: string }) {
  return <Fish size={size} strokeWidth={2.5} className={cn("inline-block shrink-0 align-[-0.15em]", !className?.includes("text-") && "text-[var(--accent-ink)]", className)} aria-label="Fish Coins" />;
}

// Translated strings still carry these emoji (they are part of every language's text);
// they are drawn as icons instead.
const INLINE: Record<string, (size: number) => ReactNode> = {
  "🐟": (s) => <Coin size={s} />,
  "🔊": (s) => <Volume2 size={s} className="inline-block align-[-0.15em]" aria-label="listen" />,
  "🐢": (s) => <Turtle size={s} className="inline-block align-[-0.15em]" aria-label="slow" />,
  "🎉": (s) => <PartyPopper size={s} className="inline-block align-[-0.15em] text-gold" aria-hidden />,
  "⭐": (s) => <Star size={s} className="inline-block fill-gold align-[-0.15em] text-gold" aria-hidden />,
  "⚠️": (s) => <AlertTriangle size={s} className="inline-block align-[-0.15em] text-coral" aria-hidden />,
  "✓": (s) => <Check size={s} strokeWidth={3} className="inline-block align-[-0.15em]" aria-hidden />,
};
const INLINE_RE = new RegExp(`(${Object.keys(INLINE).map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "u");

/** Text with the interface emoji swapped for icons. */
export function IconText({ text, size = 16 }: { text: string; size?: number }) {
  const parts = text.split(INLINE_RE);
  if (parts.length === 1) return <>{text}</>;
  return <>{parts.map((p, i) => <Fragment key={i}>{INLINE[p] ? INLINE[p](size) : p}</Fragment>)}</>;
}


// Shop items drawn with icons. The animal avatars keep their emoji until
// custom art is made for them.
const ITEM_ICONS: Record<string, { icon: LucideIcon; className: string }> = {
  "streak-freeze": { icon: Snowflake, className: "text-[var(--accent-ink)]" },
  "acc-glasses": { icon: Glasses, className: "text-[var(--text)]" },
  "acc-cap": { icon: GraduationCap, className: "text-[var(--text)]" },
  "acc-crown": { icon: Crown, className: "fill-gold text-[var(--text)]" },
  "anim-confetti": { icon: PartyPopper, className: "text-gold" },
  "anim-fireworks": { icon: Sparkles, className: "fill-gold text-[var(--text)]" },
  "anim-fish": { icon: Fish, className: "text-[var(--accent-ink)]" },
};

export const DEFAULT_AVATAR = "avatar-fish";

/** The picture for a shop item: the person's own face for the default avatar, an icon, or the emoji still waiting for art. */
export function ItemArt({ item, size = 40, seed = "" }: { item?: { id: string; value: string }; size?: number; seed?: string }) {
  if (!item || item.id === DEFAULT_AVATAR) return <PeepAvatar seed={seed} size={size} />;
  const ic = ITEM_ICONS[item.id];
  if (ic) return <ic.icon size={size} className={ic.className} strokeWidth={2} aria-hidden />;
  return <span aria-hidden>{item.value}</span>;
}
