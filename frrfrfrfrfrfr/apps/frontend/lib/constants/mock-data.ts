import { Users, Video, Star, TrendingUp } from "lucide-react";
import type { Stream, Profile, Ad, Wallet } from "@/lib/api";

/* ──────────────────────────────────────────────
   Fallback data displayed when the API is offline.
   Kept in a dedicated module to declutter page components.
────────────────────────────────────────────── */

export type StatItem = {
  label: string;
  value: string;
  Icon: React.ComponentType<{ size?: number; className?: string }>;
};

export const ICON_MAP: Record<
  string,
  React.ComponentType<{ size?: number; className?: string }>
> = {
  users: Users,
  video: Video,
  star: Star,
  trending: TrendingUp,
};

export const MOCK_STATS: StatItem[] = [
  { label: "Modelki Online", value: "2,847", Icon: Users },
  { label: "Live Streams", value: "1,203", Icon: Video },
  { label: "Ocena Platformy", value: "99.8%", Icon: Star },
  { label: "Nowi Dziś", value: "+348", Icon: TrendingUp },
];

export const MOCK_STREAMS: Stream[] = [
  {
    id: 1,
    name: "Adriana VIP",
    viewers: "3.2k",
    isPrivate: false,
    img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600&auto=format",
  },
  {
    id: 2,
    name: "Bella Gold",
    viewers: "1.8k",
    isPrivate: true,
    img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&auto=format",
  },
  {
    id: 3,
    name: "Klaudia Live",
    viewers: "941",
    isPrivate: false,
    img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&auto=format",
  },
  {
    id: 4,
    name: "Diana Secret",
    viewers: "2.1k",
    isPrivate: true,
    img: "https://images.unsplash.com/photo-1517260739337-6799d239ce83?w=600&auto=format",
  },
];

export const MOCK_PROFILES: Profile[] = [
  {
    id: 1,
    name: "Anastazja",
    age: 24,
    city: "Warszawa",
    img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400",
  },
  {
    id: 2,
    name: "Bella",
    age: 22,
    city: "Kraków",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400",
  },
  {
    id: 3,
    name: "Kasia",
    age: 26,
    city: "Gdańsk",
    img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400",
  },
  {
    id: 4,
    name: "Elena",
    age: 23,
    city: "Wrocław",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400",
  },
];

export const MOCK_ADS: Ad[] = [
  {
    id: 1,
    name: "Sofia",
    price: "400 zł/h",
    city: "Warszawa",
    type: "VIP Escort",
    img: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600&auto=format",
  },
  {
    id: 2,
    name: "Natalia",
    price: "300 zł/h",
    city: "Kraków",
    type: "Massage",
    img: "https://images.unsplash.com/photo-1526510747491-58f928ec870f?w=600&auto=format",
  },
  {
    id: 3,
    name: "Wiktoria",
    price: "500 zł/h",
    city: "Poznań",
    type: "Premium",
    img: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=600&auto=format",
  },
  {
    id: 4,
    name: "Magda",
    price: "250 zł/h",
    city: "Gdańsk",
    type: "Standard",
    img: "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=600&auto=format",
  },
];

export const MOCK_WALLET: Wallet = { balance: 2450, tokens: 2450, btc: 0, currency: "PLN" };

export const FOOTER_GROUPS = [
  {
    title: "Ecosystem",
    links: [
      { label: "Live Theater", href: "/showup" },
      { label: "Mood Navigator", href: "/erodate" },
      { label: "Discovery", href: "/eskort" },
      { label: "VIP Room", href: "/darkroom" },
    ],
  },
  {
    title: "Curated",
    links: [
      { label: "Rankings", href: "/erodate" },
      { label: "New Arrivals", href: "/eskort" },
      { label: "Verified Models", href: "/showup" },
      { label: "Escort Listings", href: "/eskort" },
    ],
  },
  {
    title: "Presence",
    links: [
      { label: "Journal", href: "/journal" },
      { label: "Shop", href: "/shop" },
      { label: "Community", href: "/messages" },
      { label: "Events", href: "/showup" },
    ],
  },
  {
    title: "Integrity",
    links: [
      { label: "Privacy", href: "#" },
      { label: "RODO", href: "#" },
      { label: "Terms", href: "#" },
      { label: "Support", href: "#" },
    ],
  },
] as const;
