"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import DashboardLayout from "@/components/DashboardLayout";
import {
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  MoreHorizontal,
  Play,
  Eye,
  Flame,
  Crown,
  Verified,
  ImageIcon,
  Video,
} from "lucide-react";

interface FeedPost {
  id: string;
  author: {
    name: string;
    username: string;
    avatar: string;
    isVerified: boolean;
    isPremium: boolean;
  };
  content: string;
  media?: {
    type: "image" | "video";
    url: string;
    isBlurred: boolean;
  }[];
  likes: number;
  comments: number;
  shares: number;
  views: number;
  timestamp: string;
  isLiked: boolean;
  isBookmarked: boolean;
}

const MOCK_POSTS: FeedPost[] = [
  {
    id: "1",
    author: {
      name: "Natalia Rose",
      username: "@natalia_rose",
      avatar: "https://picsum.photos/seed/nat1/200/200",
      isVerified: true,
      isPremium: true,
    },
    content: "Nowa sesja już dostępna 🔥 Sprawdź mój profil po więcej...",
    media: [
      { type: "image", url: "https://picsum.photos/seed/post1/800/1000", isBlurred: false },
    ],
    likes: 2847,
    comments: 156,
    shares: 89,
    views: 15420,
    timestamp: "2h",
    isLiked: false,
    isBookmarked: false,
  },
  {
    id: "2",
    author: {
      name: "Victoria Lux",
      username: "@victoria_lux",
      avatar: "https://picsum.photos/seed/vic2/200/200",
      isVerified: true,
      isPremium: true,
    },
    content: "Live stream dzisiaj o 21:00! Nie przegap 💜",
    media: [
      { type: "video", url: "https://picsum.photos/seed/post2/800/1000", isBlurred: false },
    ],
    likes: 4521,
    comments: 312,
    shares: 167,
    views: 28900,
    timestamp: "4h",
    isLiked: true,
    isBookmarked: true,
  },
  {
    id: "3",
    author: {
      name: "Mia Diamond",
      username: "@mia_diamond",
      avatar: "https://picsum.photos/seed/mia3/200/200",
      isVerified: true,
      isPremium: false,
    },
    content: "Weekend vibes ✨ Kto chce pogadać?",
    media: [
      { type: "image", url: "https://picsum.photos/seed/post3/800/1000", isBlurred: false },
    ],
    likes: 1893,
    comments: 98,
    shares: 45,
    views: 9870,
    timestamp: "6h",
    isLiked: false,
    isBookmarked: false,
  },
  {
    id: "4",
    author: {
      name: "Luna Star",
      username: "@luna_star",
      avatar: "https://picsum.photos/seed/luna4/200/200",
      isVerified: true,
      isPremium: true,
    },
    content: "Ekskluzywna zawartość tylko dla subskrybentów 👑",
    media: [
      { type: "image", url: "https://picsum.photos/seed/post4/800/1000", isBlurred: true },
    ],
    likes: 6234,
    comments: 445,
    shares: 234,
    views: 45600,
    timestamp: "8h",
    isLiked: false,
    isBookmarked: false,
  },
];

const FeedPost = ({ post }: { post: FeedPost }) => {
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [isBookmarked, setIsBookmarked] = useState(post.isBookmarked);
  const [likes, setLikes] = useState(post.likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(isLiked ? likes - 1 : likes + 1);
  };

  return (
    <article className="neon-glass rounded-3xl overflow-hidden transition-all duration-500">
      <span className="shine" />
      <span className="shine shine-bottom" />
      <span className="glow" />
      <span className="glow glow-bottom" />
      <span className="glow glow-bright" />
      <span className="glow glow-bright glow-bottom" />
      <div className="inner relative z-10">
        {/* Header */}
        <div className="p-4 flex items-center justify-between">
        <Link href={`/models/${post.author.username.slice(1)}`} className="flex items-center gap-3 group">
          <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-hexxxo-purple/40">
            <Image src={post.author.avatar} alt={post.author.name} fill className="object-cover" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-white group-hover:text-hexxxo-pink transition-colors">
                {post.author.name}
              </span>
              {post.author.isVerified && <Verified className="w-4 h-4 text-hexxxo-cyan" />}
              {post.author.isPremium && <Crown className="w-4 h-4 text-yellow-500" />}
            </div>
            <span className="text-xs text-white/40">{post.author.username} · {post.timestamp}</span>
          </div>
        </Link>
        <button className="p-2 hover:bg-white/5 rounded-full transition-colors">
          <MoreHorizontal className="w-5 h-5 text-white/40" />
        </button>
      </div>

      {/* Content */}
      <p className="px-4 pb-3 text-white/80 text-sm relative z-10">{post.content}</p>

      {/* Media */}
      {post.media && post.media.length > 0 && (
        <div className="relative aspect-4/5 max-h-[500px] z-10">
          <Image
            src={post.media[0].url}
            alt="Post media"
            fill
            className={`object-cover ${post.media[0].isBlurred ? "blur-xl" : ""}`}
          />
          {post.media[0].isBlurred && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40">
              <button className="px-6 py-3 bg-hexxxo-purple rounded-full font-bold text-sm flex items-center gap-2 hover:bg-hexxxo-pink transition-colors">
                <Crown className="w-4 h-4" />
                ODBLOKUJ ZA 50 ŻETONÓW
              </button>
            </div>
          )}
          {post.media[0].type === "video" && !post.media[0].isBlurred && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-hexxxo-pink/90 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                <Play className="w-6 h-6 text-white fill-current ml-1" />
              </div>
            </div>
          )}
          <div className="absolute top-3 right-3 flex items-center gap-2 px-2 py-1 bg-black/80 rounded-full">
            <Eye className="w-3 h-3 text-white/60" />
            <span className="text-[10px] text-white/60 font-medium">{post.views.toLocaleString()}</span>
          </div>
          {post.media[0].type === "video" && (
            <div className="absolute top-3 left-3 px-2 py-1 bg-red-500/90 rounded-full">
              <Video className="w-3 h-3 text-white" />
            </div>
          )}
          {post.media[0].type === "image" && (
            <div className="absolute top-3 left-3 px-2 py-1 bg-white/20 rounded-full">
              <ImageIcon className="w-3 h-3 text-white" />
            </div>
          )}
        </div>
      )}

        {/* Actions */}
        <div className="p-4 flex items-center justify-between border-t border-white/5 bg-white/2">
          <div className="flex items-center gap-6">
          <button
            onClick={handleLike}
            className={`flex items-center gap-2 transition-colors ${isLiked ? "text-red-500" : "text-white/60 hover:text-red-500"}`}
          >
            <Heart className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
            <span className="text-sm font-medium">{likes.toLocaleString()}</span>
          </button>
          <button className="flex items-center gap-2 text-white/60 hover:text-hexxxo-cyan transition-colors">
            <MessageCircle className="w-5 h-5" />
            <span className="text-sm font-medium">{post.comments}</span>
          </button>
          <button className="flex items-center gap-2 text-white/60 hover:text-hexxxo-purple transition-colors">
            <Share2 className="w-5 h-5" />
            <span className="text-sm font-medium">{post.shares}</span>
          </button>
        </div>
        <button
          onClick={() => setIsBookmarked(!isBookmarked)}
          className={`transition-colors ${isBookmarked ? "text-yellow-500" : "text-white/60 hover:text-yellow-500"}`}
        >
          <Bookmark className={`w-5 h-5 ${isBookmarked ? "fill-current" : ""}`} />
        </button>
      </div>
    </div>
    </article>
  );
};

export default function FeedPage() {
  const [activeTab, setActiveTab] = useState<"all" | "following" | "trending">("all");

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-black text-white italic tracking-tight mb-2">
            FEED
          </h1>
          <p className="text-white/40 text-sm">Najnowsze posty od Twoich ulubionych modelek</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 p-1 bg-[#0a0a0f]/95 border border-white/10 rounded-2xl">
          {[
            { id: "all", label: "WSZYSTKIE", icon: Flame },
            { id: "following", label: "OBSERWOWANE", icon: Heart },
            { id: "trending", label: "POPULARNE", icon: Crown },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-black tracking-wider transition-all ${
                activeTab === tab.id
                  ? "bg-hexxxo-purple text-white"
                  : "text-white/40 hover:text-white/60"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Posts */}
        <div className="space-y-8">
          {MOCK_POSTS.map((post) => (
            <FeedPost key={post.id} post={post} />
          ))}
        </div>

        {/* Load More */}
        <div className="mt-8 text-center">
          <button className="px-8 py-3 bg-[#0a0a0f]/95 hover:bg-white/10 border border-white/10 rounded-2xl text-sm font-bold text-white/60 hover:text-white transition-all">
            ZAŁADUJ WIĘCEJ
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
