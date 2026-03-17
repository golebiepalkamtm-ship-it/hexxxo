"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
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
  Loader2,
} from "lucide-react";
import { socialService } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

interface FeedPostData {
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

const FeedPost = ({ post }: { post: FeedPostData }) => {
  const { user } = useAuth();
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [isBookmarked, setIsBookmarked] = useState(post.isBookmarked);
  const [likes, setLikes] = useState(post.likes);
  const [showComments, setShowComments] = useState(false);
  const [commentsList, setCommentsList] = useState<Array<{ id: string; content: string; userName: string; timestamp: string }>>([]);
  const [commentLoading, setCommentLoading] = useState(false);

  const handleLike = async () => {
    if (!user) return alert("ZALOGUJ SIĘ, ABY POLUBIĆ POST.");
    try {
      if (isLiked) {
        await socialService.unlikePost(post.id);
        setLikes(prev => prev - 1);
      } else {
        await socialService.likePost(post.id);
        setLikes(prev => prev + 1);
      }
      setIsLiked(!isLiked);
    } catch (err) {
      console.error(err);
    }
  };

  const handleBookmark = async () => {
    if (!user) return alert("ZALOGUJ SIĘ, ABY ZAPISAĆ POST.");
    setIsBookmarked(!isBookmarked);
  };

  useEffect(() => {
    if (showComments && post.id) {
       const fetchComments = async () => {
          setCommentLoading(true);
          try {
             const data = await socialService.getComments(post.id);
             setCommentsList(data || []);
          } catch (err) {
             console.error(err);
          } finally {
             setCommentLoading(false);
          }
       };
       fetchComments();
    }
  }, [showComments, post.id]);

  return (
    <article className="neon-glass rounded-2xl sm:rounded-3xl overflow-hidden transition-all duration-500">
      <span className="shine" />
      <span className="shine shine-bottom" />
      <span className="glow" />
      <span className="glow glow-bottom" />
      <span className="glow glow-bright" />
      <span className="glow glow-bright glow-bottom" />
      <div className="inner relative z-10">
        {/* Header */}
        <div className="p-3 sm:p-4 flex items-center justify-between">
        <Link href={`/models/${post.author.username.replace('@', '')}`} className="flex items-center gap-2 sm:gap-3 group">
          <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 border-primary/40">
            <Image src={post.author.avatar || "https://picsum.photos/seed/default/200/200"} alt={post.author.name} fill className="object-cover" />
          </div>
          <div>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="font-bold text-sm sm:text-base text-white group-hover:text-hexxxo-pink transition-colors">
                {post.author.name}
              </span>
              {post.author.isVerified && <Verified className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-hexxxo-cyan" />}
              {post.author.isPremium && <Crown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-500" />}
            </div>
            <span className="text-[10px] sm:text-xs text-white/40">{post.author.username} · {post.timestamp}</span>
          </div>
        </Link>
        <button className="p-1.5 sm:p-2 hover:bg-white/5 rounded-full transition-colors">
          <MoreHorizontal className="w-4 h-4 sm:w-5 sm:h-5 text-white/40" />
        </button>
      </div>

      {/* Content */}
      <p className="px-3 sm:px-4 pb-2 sm:pb-3 text-white/80 text-xs sm:text-sm relative z-10">{post.content}</p>

      {/* Media */}
      {post.media && post.media.length > 0 && (
        <div className="relative aspect-4/5 max-h-[400px] sm:max-h-[500px] z-10">
          <Image
            src={post.media[0].url}
            alt="Post media"
            fill
            className={`object-cover ${post.media[0].isBlurred ? "blur-xl" : ""}`}
          />
          {post.media[0].isBlurred && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40">
              <button className="px-4 sm:px-6 py-2 sm:py-3 bg-hexxxo-purple rounded-full font-bold text-xs sm:text-sm flex items-center gap-1.5 sm:gap-2 hover:bg-hexxxo-pink transition-colors">
                <Crown className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                ODBLOKUJ ZA 50 ŻETONÓW
              </button>
            </div>
          )}
          {post.media[0].type === "video" && !post.media[0].isBlurred && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-hexxxo-pink/90 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                <Play className="w-5 h-5 sm:w-6 sm:h-6 text-white fill-current ml-1" />
              </div>
            </div>
          )}
          <div className="absolute top-2 right-2 sm:top-3 sm:right-3 flex items-center gap-1.5 sm:gap-2 px-1.5 sm:px-2 py-0.5 sm:py-1 bg-black/80 rounded-full">
            <Eye className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white/60" />
            <span className="text-[9px] sm:text-[10px] text-white/60 font-medium">{post.views.toLocaleString()}</span>
          </div>
          {post.media[0].type === "video" && (
            <div className="absolute top-2 left-2 sm:top-3 sm:left-3 px-1.5 sm:px-2 py-0.5 sm:py-1 bg-red-500/90 rounded-full">
              <Video className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white" />
            </div>
          )}
          {post.media[0].type === "image" && (
            <div className="absolute top-2 left-2 sm:top-3 sm:left-3 px-1.5 sm:px-2 py-0.5 sm:py-1 bg-white/20 rounded-full">
              <ImageIcon className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white" />
            </div>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="p-3 sm:p-4 flex items-center justify-between border-t border-white/5 bg-white/2">
        <div className="flex items-center gap-4 sm:gap-6">
          <button
            onClick={handleLike}
            className={`flex items-center gap-1.5 sm:gap-2 transition-colors ${isLiked ? "text-red-500" : "text-white/60 hover:text-red-500"}`}
          >
            <Heart className={`w-4 h-4 sm:w-5 sm:h-5 ${isLiked ? "fill-current" : ""}`} />
            <span className="text-xs sm:text-sm font-medium">{likes.toLocaleString()}</span>
          </button>
          <button 
            onClick={() => setShowComments(!showComments)}
            className={`flex items-center gap-1.5 sm:gap-2 transition-colors ${showComments ? "text-hexxxo-cyan" : "text-white/60 hover:text-hexxxo-cyan"}`}
          >
            <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-xs sm:text-sm font-medium">{post.comments}</span>
          </button>
          <button className="flex items-center gap-1.5 sm:gap-2 text-white/60 hover:text-hexxxo-purple transition-colors">
            <Share2 className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-xs sm:text-sm font-medium">{post.shares}</span>
          </button>
        </div>
        <button
          onClick={handleBookmark}
          className={`transition-colors ${isBookmarked ? "text-yellow-500" : "text-white/60 hover:text-yellow-500"}`}
        >
          <Bookmark className={`w-4 h-4 sm:w-5 sm:h-5 ${isBookmarked ? "fill-current" : ""}`} />
        </button>
      </div>

      {/* Comments section */}
      {showComments && (
        <div className="p-4 border-t border-white/5 bg-black/40 space-y-4">
          <div className="flex gap-3">
             <div className="w-8 h-8 rounded-full bg-white/10 shrink-0" />
             <div className="flex-1">
                <input 
                  type="text" 
                  placeholder="Napisz komentarz..." 
                  onKeyDown={async (e) => {
                    if (e.key === 'Enter' && e.currentTarget.value.trim()) {
                       const content = e.currentTarget.value;
                       e.currentTarget.value = '';
                       try {
                          await socialService.createComment(post.id, content);
                          // Refresh comments
                          const data = await socialService.getComments(post.id);
                          setCommentsList(data || []);
                       } catch (err) {
                          console.error(err);
                       }
                    }
                  }}
                  className="w-full bg-white/5 border border-white/10 rounded-full px-4 py-1.5 text-xs text-white focus:outline-none focus:border-hexxxo-cyan transition-all"
                />
             </div>
          </div>
          <div className="space-y-3 pl-4 border-l border-white/10">
             {commentLoading ? (
               <Loader2 className="w-4 h-4 text-hexxxo-cyan animate-spin mx-auto" />
             ) : commentsList.length > 0 ? (
                commentsList.map((c) => (
                  <div key={c.id} className="flex flex-col gap-1 text-[10px]">
                     <div className="flex justify-between">
                        <span className="font-bold text-hexxxo-cyan uppercase">{c.userName || 'Użytkownik'}</span>
                        <span className="text-[8px] text-white/20">{c.timestamp}</span>
                     </div>
                     <span className="text-white/60">{c.content}</span>
                  </div>
                ))
             ) : (
                <span className="text-[10px] text-white/20 italic">Brak komentarzy. Bądź pierwszy!</span>
             )}
          </div>
        </div>
      )}
    </div>
    </article>
  );
};

export default function FeedPage() {
  const [activeTab, setActiveTab] = useState<"all" | "following" | "trending">("all");
  const [posts, setPosts] = useState<FeedPostData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { user, profile } = useAuth();
  const [newPostContent, setNewPostContent] = useState("");

  useEffect(() => {
    const fetchPosts = async () => {
      setIsLoading(true);
      try {
        // socialService.getFeed() in api.ts doesn't take arguments yet
        const rawPosts = await socialService.getFeed();
        
        // Map raw SocialPost to FeedPostData
        const mappedPosts: FeedPostData[] = rawPosts.map(p => ({
          id: p.id,
          author: {
            name: p.userName,
            username: `@${p.userName.toLowerCase().replace(/\s+/g, '_')}`,
            avatar: `https://picsum.photos/seed/${p.userId}/200/200`,
            isVerified: true,
            isPremium: p.likes > 1000,
          },
          content: p.content,
          media: p.imageUrl ? [{
            type: p.type === "VIDEO" ? "video" : "image",
            url: p.imageUrl,
            isBlurred: false,
          }] : [],
          likes: p.likes,
          comments: p.comments,
          shares: Math.floor(p.likes / 10),
          views: p.likes * 5,
          timestamp: p.timestamp,
          isLiked: false,
          isBookmarked: false,
        }));

        setPosts(mappedPosts);
      } catch (err) {
        console.error(err);
        setPosts([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPosts();
  }, [activeTab]);

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-4 sm:py-6 lg:py-8">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-4xl sm:text-5xl font-black italic tracking-tighter mb-2 neon-text-pink uppercase">
            FEED_VIBE
          </h1>
          <p className="text-white/40 text-xs sm:text-sm font-black uppercase tracking-widest">Ekskluzywne treści od Twoich ikon</p>
        </div>

        {/* Create Post */}
        {user && (
          <div className="luxury-card p-6 sm:p-8 mb-12 group overflow-hidden">
             <div className="absolute -top-10 -right-10 w-40 h-40 bg-hexxxo-cyan/5 blur-3xl group-hover:bg-hexxxo-cyan/10 transition-colors" />
             <div className="flex gap-6 mb-6">
                <div className="relative w-16 h-16 rounded-3xl border-2 border-hexxxo-cyan/40 bg-white/5 overflow-hidden shrink-0 shadow-2xl">
                   {profile?.avatar_url && <Image src={profile.avatar_url} alt="Me" fill className="object-cover" />}
                   {!profile?.avatar_url && <div className="w-full h-full bg-linear-to-br from-hexxxo-purple to-hexxxo-pink opacity-50" />}
                </div>
                <textarea 
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  placeholder="PODZIEL SIĘ SWOIM ŚWIATEM..." 
                  className="flex-1 bg-white/5 border border-white/10 rounded-3xl p-6 text-sm text-white focus:outline-none focus:border-hexxxo-cyan/50 transition-all resize-none min-h-[120px] placeholder:text-white/10 italic font-medium"
                />
             </div>
             <div className="flex items-center justify-between">
                <div className="flex gap-3">
                   <input 
                      type="file" 
                      id="post-image-upload" 
                      className="hidden" 
                      accept="image/*"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          try {
                            const res = await socialService.uploadMedia(file);
                            if (res.success) {
                              alert("Wgrano zdjęcie: " + res.url);
                            }
                          } catch (err) {
                            console.error(err);
                          }
                        }
                      }}
                   />
                   <button 
                     onClick={() => document.getElementById('post-image-upload')?.click()}
                     className="p-3 bg-white/5 hover:bg-white/10 border border-white/5 rounded-2xl transition-all text-white/40 hover:text-hexxxo-cyan cursor-pointer"
                   >
                      <ImageIcon className="w-6 h-6" />
                   </button>
                   <button className="p-3 bg-white/5 hover:bg-white/10 border border-white/5 rounded-2xl transition-all text-white/40 hover:text-hexxxo-pink cursor-pointer">
                      <Video className="w-6 h-6" />
                   </button>
                </div>
                <button 
                  onClick={async () => {
                    if (!newPostContent.trim()) return;
                    try {
                      const res = await socialService.createPost(newPostContent);
                      if (res.success) {
                        setNewPostContent("");
                        const newPost: FeedPostData = {
                           id: res.post.id,
                           author: {
                               name: profile?.full_name || "Ja",
                               username: `@${profile?.username || 'me'}`,
                               avatar: profile?.avatar_url || "",
                               isVerified: true,
                               isPremium: true
                           },
                           content: res.post.content,
                           likes: 0,
                           comments: 0,
                           shares: 0,
                           views: 0,
                           timestamp: "Teraz",
                           isLiked: false,
                           isBookmarked: false,
                           media: res.post.imageUrl ? [{ type: 'image', url: res.post.imageUrl, isBlurred: false }] : []
                        };
                        setPosts([newPost, ...posts]);
                      }
                    } catch (err) {
                       console.error(err);
                    }
                  }}
                  disabled={!newPostContent.trim()}
                  className="premium-button text-[10px]"
                >
                   PUBLIKUJ_TERAZ
                </button>
             </div>
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-2 mb-10 p-1.5 neon-glass rounded-3xl overflow-hidden border-white/5">
          {[
            { id: "all", label: "ELITE_FEED", icon: Flame },
            { id: "following", label: "OBSERWOWANE", icon: Heart },
            { id: "trending", label: "HOT_POPULARNE", icon: Crown },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`flex-1 flex items-center justify-center gap-2.5 py-4 rounded-2xl text-[10px] sm:text-xs font-black tracking-[0.2em] transition-all relative overflow-hidden group ${
                activeTab === tab.id
                  ? "text-white"
                  : "text-white/30 hover:text-white/60"
              }`}
            >
              {activeTab === tab.id && (
                <motion.div 
                  layoutId="feed-tab-bg"
                  className="absolute inset-0 bg-linear-to-r from-hexxxo-purple/40 to-hexxxo-pink/40 border border-white/10"
                />
              )}
              <tab.icon className={`w-4 h-4 relative z-10 ${activeTab === tab.id ? "text-hexxxo-cyan" : ""}`} />
              <span className="relative z-10 italic uppercase">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Posts */}
        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 space-y-4">
              <Loader2 className="w-10 h-10 text-hexxxo-pink animate-spin" />
              <p className="text-white/40 font-black italic text-xs tracking-widest">ŁADOWANIE_FEEDU...</p>
            </div>
          ) : posts.length > 0 ? (
            posts.map((post) => (
              <FeedPost key={post.id} post={post} />
            ))
          ) : (
            <div className="text-center py-20 px-8 glass-card rounded-3xl border-white/5">
              <p className="text-white/60 font-medium mb-2">Brak postów do wyświetlenia.</p>
              <p className="text-white/20 text-xs">Zacznij obserwować modelki, aby zobaczyć ich posty tutaj!</p>
            </div>
          )}
        </div>

        {/* Load More */}
        {!isLoading && posts.length > 0 && (
          <div className="mt-6 sm:mt-8 text-center">
            <button className="px-6 sm:px-8 py-2.5 sm:py-3 bg-[#0a0a0f]/95 hover:bg-white/10 border border-white/10 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-bold text-white/60 hover:text-white transition-all">
              ZAŁADUJ WIĘCEJ
            </button>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
