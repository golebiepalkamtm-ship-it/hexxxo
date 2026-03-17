import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";
import { createClient as createRedisClient } from "redis";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors({ origin: true, credentials: true }));

// Supabase Setup
const supabaseUrl = process.env.SUPABASE_URL || "";
const supabaseKey = process.env.SUPABASE_ANON_KEY || "";
const supabase = createClient(supabaseUrl, supabaseKey);

// Redis Setup
const redis = createRedisClient({ 
  url: process.env.REDIS_URL,
  socket: {
    reconnectStrategy: (retries) => {
      if (retries > 3) return new Error("Redis connection failed");
      return 1000;
    }
  }
});
redis.on("error", (err) => {
  // Silent in development if connection refused
  const isConnRefused = err.message?.includes("ECONNREFUSED") || (err as any).code === "ECONNREFUSED" || 
    (err instanceof Error && (err as any).errors?.some((e: any) => e.code === "ECONNREFUSED"));
    
  if (isConnRefused) {
    // console.warn("[REDIS] Dating Service: Broker unavailable, caching disabled.");
  } else {
    console.error("Redis Client Error", err);
  }
});
redis.connect().catch(() => {
  // Silent catch
});

// Matching Algorithm
function calculateMatchScore(userA: any, profile: any) {
  const WEIGHTS = {
    LOCATION: 0.4,
    VERIFIED: 0.2,
    POPULARITY: 0.3,
    RECENCY: 0.1
  };

  // Mock distance if location not set
  const proximityFactor = profile.location ? 0.9 : 0.4;
  
  const verifiedScore = profile.verified ? 100 : 0;
  
  const followerCount = profile.user_follow_count || 0;
  const popularityScore = Math.min(100, followerCount * 5);

  const lastLogin = profile.last_login ? new Date(profile.last_login).getTime() : 0;
  const recencyHours = (Date.now() - lastLogin) / 3600000;
  const activityScore = Math.max(0, 100 - (recencyHours / 2));

  const score = 
    (WEIGHTS.LOCATION * proximityFactor * 100) +
    (WEIGHTS.VERIFIED * verifiedScore) +
    (WEIGHTS.POPULARITY * popularityScore) +
    (WEIGHTS.RECENCY * activityScore);
    
  return score;
}

app.get("/api/profiles", async (req, res) => {
  try {
    const { data: profiles, error } = await supabase
      .from("profiles")
      .select("*, follower_count:user_follow!following_id(count)")
      .eq("role", "model");

    if (error) throw error;

    const processed = (profiles || []).map(p => ({
      ...p,
      follower_count: p.follower_count?.[0]?.count || 0,
      matchScore: calculateMatchScore({}, p)
    })).sort((a: any, b: any) => b.matchScore - a.matchScore);

    res.json(processed);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/swipe-cards", async (req, res) => {
  try {
    const { data: profiles, error } = await supabase
      .from("profiles")
      .select("*, follower_count:user_follow!following_id(count)")
      .eq("role", "model");

    if (error) throw error;

    const cards = (profiles || []).map(p => {
      const followerCount = p.follower_count?.[0]?.count || 0;
      const score = calculateMatchScore({}, { ...p, user_follow_count: followerCount });
      return {
        id: p.id,
        name: `${p.username}, ${p.birth_date ? new Date().getFullYear() - new Date(p.birth_date).getFullYear() : '20'}`,
        distance: p.location || "W pobliżu",
        img: p.profile_photo || p.avatar_url || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800",
        score: score.toFixed(1),
        verified: p.verified
      };
    }).sort((a: any, b: any) => parseFloat(b.score) - parseFloat(a.score));
    
    res.json(cards);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/like", async (req, res) => {
  const { fromUserId, toUserId } = req.body;
  
  try {
    const { error: followError } = await supabase
      .from("user_follow")
      .insert({ follower_id: fromUserId, following_id: toUserId });

    if (followError) throw followError;

    const { data: mutualLike } = await supabase
      .from("user_follow")
      .select("*")
      .eq("follower_id", toUserId)
      .eq("following_id", fromUserId)
      .single();

    const isMutual = !!mutualLike;
    
    res.json({
      success: true,
      match: isMutual,
      message: isMutual ? "It's a Match!" : "Liked"
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/dislike", async (req, res) => {
  const { fromUserId, toUserId } = req.body;
  try {
    const { error } = await supabase
      .from("user_dislikes")
      .insert({ user_id: fromUserId, disliked_user_id: toUserId });

    if (error && error.code !== "23505") throw error;
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/super-like", async (req, res) => {
  const { fromUserId, toUserId } = req.body;
  try {
    const { error: followError } = await supabase
      .from("user_follow")
      .insert({ follower_id: fromUserId, following_id: toUserId });

    if (followError) throw followError;

    const { error: superLikeError } = await supabase
      .from("super_likes")
      .insert({ from_user_id: fromUserId, to_user_id: toUserId });

    if (superLikeError && superLikeError.code !== "23505") throw superLikeError;

    res.json({ success: true, message: "Super Like sent!" });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/matches/:userId", async (req, res) => {
  const { userId } = req.params;
  try {
    const { data: following } = await supabase
      .from("user_follow")
      .select("following_id")
      .eq("follower_id", userId);

    const followingIds = (following || []).map(f => f.following_id);

    if (followingIds.length === 0) {
      return res.json([]);
    }

    const { data: mutualFollows } = await supabase
      .from("user_follow")
      .select("follower_id")
      .in("follower_id", followingIds)
      .eq("following_id", userId);

    const matchIds = (mutualFollows || []).map(m => m.follower_id);

    if (matchIds.length === 0) {
      return res.json([]);
    }

    const { data: matches } = await supabase
      .from("profiles")
      .select("id, username, avatar_url, profile_photo, bio, location")
      .in("id", matchIds);

    res.json(matches || []);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/profile/:userId", async (req, res) => {
  const { userId } = req.params;
  try {
    const { data: profile, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();

    if (error) throw error;

    const { data: media } = await supabase
      .from("user_media")
      .select("*")
      .eq("user_id", userId)
      .eq("visibility", "public")
      .order("created_at", { ascending: false });

    res.json({ ...profile, media: media || [] });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/health", (req, res) => {
  res.json({ status: "UP", service: "DATING_SERVICE" });
});

const PORT = process.env.PORT || 4040;
app.listen(PORT, () => {
  console.log(`[Dating Service] Running on port ${PORT}`);
});
