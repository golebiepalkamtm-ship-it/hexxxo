import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import multer from "multer";
import { Kafka, logLevel } from "kafkajs";
import { createClient } from "@supabase/supabase-js";
import axios from "axios";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const supabaseUrl = process.env.SUPABASE_URL || "";
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || "";
const supabase = createClient(supabaseUrl, supabaseKey);

const upload = multer({ storage: multer.memoryStorage() });

const kafka = new Kafka({
  clientId: "social-service",
  brokers: [process.env.KAFKA_BROKER || "localhost:9092"],
  retry: { initialRetryTime: 100, retries: 0 },
  logLevel: logLevel.NOTHING
});

const producer = kafka.producer();
let isKafkaConnected = false;

const connectKafka = async () => {
  try {
    await producer.connect();
    isKafkaConnected = true;
    console.log("[KAFKA] Social Service Producer connected");
  } catch (err) {
    console.warn("[KAFKA] Social Service: Broker unavailable");
  }
};

// --- MEDIA UPLOAD (S3/Supabase Storage) ---

app.post("/api/media/upload", upload.single("file"), async (req, res) => {
  const { userId, type = "photo", visibility = "public" } = req.body;
  const file = req.file;

  if (!file) return res.status(400).json({ error: "No file uploaded" });

  try {
    const fileName = `${userId}/${Date.now()}-${file.originalname}`;
    const { data, error } = await supabase.storage
      .from("user-media")
      .upload(fileName, file.buffer, {
        contentType: file.mimetype,
        upsert: true
      });

    if (error) throw error;

    const { data: { publicUrl } } = supabase.storage
      .from("user-media")
      .getPublicUrl(fileName);

    // Save to DB
    const { data: mediaEntry, error: dbError } = await supabase
      .from("user_media")
      .insert({
        user_id: userId,
        type,
        url: publicUrl,
        visibility
      })
      .select()
      .single();

    if (dbError) throw dbError;

    res.json({ success: true, url: publicUrl, mediaId: mediaEntry.id });

  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// --- PRIVATE MEDIA (UNLOCK WITH TOKENS) ---

app.post("/api/media/unlock", async (req, res) => {
  const { userId, mediaId, tokens = 10 } = req.body;

  try {
    // 1. Check if media exists and is private
    const { data: media, error: mediaError } = await supabase
      .from("user_media")
      .select("*")
      .eq("id", mediaId)
      .single();

    if (mediaError || !media) return res.status(404).json({ error: "Media not found" });
    if (media.visibility !== "private") return res.json({ success: true, message: "Media is already public" });

    // 2. Deduct tokens via billing-service
    try {
      const billingResponse = await axios.post(`${process.env.BILLING_SERVICE_URL || 'http://localhost:4020'}/api/spend`, {
        userId,
        amount: tokens,
        type: "unlock",
        referenceId: mediaId
      });

      if (!billingResponse.data.success) {
        return res.status(400).json({ error: "Insufficient tokens" });
      }

      // 3. Grant access (Log entry in media_access table)
      await supabase.from("token_transactions").insert({
        user_id: userId,
        type: "unlock",
        amount: -tokens,
        reference_id: mediaId
      });

      res.json({ success: true, message: "Media unlocked successfully" });

    } catch (billingError: any) {
      return res.status(400).json({ error: "Payment failed", details: billingError.message });
    }

  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// --- FEED & SOCIAL ---

app.get("/api/feed", async (req, res) => {
  try {
    const { data: posts, error } = await supabase
      .from("posts")
      .select("*, profiles(username, avatar_url)")
      .order("created_at", { ascending: false })
      .limit(50);

    if (error) throw error;

    res.json(posts);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/like", async (req, res) => {
  const { postId, userId } = req.body;
  try {
    await supabase.rpc('increment_likes', { post_id: postId });
    if (isKafkaConnected) {
      await producer.send({
        topic: "social.post_liked",
        messages: [{ value: JSON.stringify({ postId, userId, timestamp: new Date() }) }]
      });
    }
    res.json({ success: true });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

app.post("/api/posts/create", async (req, res) => {
  const { userId, content, mediaUrls = [], visibility = "public" } = req.body;
  try {
    const { data: post, error } = await supabase
      .from("posts")
      .insert({
        user_id: userId,
        content,
        media_urls: mediaUrls,
        visibility
      })
      .select("*, profiles(username, avatar_url)")
      .single();

    if (error) throw error;

    if (isKafkaConnected) {
      await producer.send({
        topic: "social.post_created",
        messages: [{ value: JSON.stringify({ postId: post.id, userId, timestamp: new Date() }) }]
      });
    }

    res.json({ success: true, post });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/follow", async (req, res) => {
  const { followerId, followingId } = req.body;
  try {
    const { error } = await supabase
      .from("user_follow")
      .insert({ follower_id: followerId, following_id: followingId });

    if (error) throw error;

    if (isKafkaConnected) {
      await producer.send({
        topic: "social.follow",
        messages: [{ value: JSON.stringify({ followerId, followingId, timestamp: new Date() }) }]
      });
    }

    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/unfollow", async (req, res) => {
  const { followerId, followingId } = req.body;
  try {
    const { error } = await supabase
      .from("user_follow")
      .delete()
      .eq("follower_id", followerId)
      .eq("following_id", followingId);

    if (error) throw error;
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/user/:userId", async (req, res) => {
  const { userId } = req.params;
  try {
    const { data: profile, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();

    if (error) throw error;

    const { count: followersCount } = await supabase
      .from("user_follow")
      .select("*", { count: "exact", head: true })
      .eq("following_id", userId);

    const { count: followingCount } = await supabase
      .from("user_follow")
      .select("*", { count: "exact", head: true })
      .eq("follower_id", userId);

    const { data: posts } = await supabase
      .from("posts")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(20);

    res.json({
      ...profile,
      followersCount: followersCount || 0,
      followingCount: followingCount || 0,
      posts: posts || []
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/comments/create", async (req, res) => {
  const { postId, userId, content, parentId = null } = req.body;
  try {
    const { data: comment, error } = await supabase
      .from("comments")
      .insert({
        post_id: postId,
        user_id: userId,
        content,
        parent_id: parentId
      })
      .select("*, profiles(username, avatar_url)")
      .single();

    if (error) throw error;

    const { data: currentPost } = await supabase
      .from("posts")
      .select("comments_count")
      .eq("id", postId)
      .single();
    
    if (currentPost) {
      await supabase
        .from("posts")
        .update({ comments_count: (currentPost.comments_count || 0) + 1 })
        .eq("id", postId);
    }

    res.json({ success: true, comment });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/comments/:postId", async (req, res) => {
  const { postId } = req.params;
  try {
    const { data: comments, error } = await supabase
      .from("comments")
      .select("*, profiles(username, avatar_url)")
      .eq("post_id", postId)
      .order("created_at", { ascending: true });

    if (error) throw error;
    res.json(comments || []);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/health", (req, res) => {
  res.json({ status: "UP", service: "SOCIAL_SERVICE_MEDIA" });
});

const PORT = process.env.PORT || 4090;
app.listen(PORT, async () => {
  console.log(`[Social Service] Running on port ${PORT}`);
  await connectKafka();
});
