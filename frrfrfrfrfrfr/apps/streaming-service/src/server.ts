import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { WebSocketServer, WebSocket } from "ws";
import http from "http";
import { createClient } from "@supabase/supabase-js";
import { Kafka, logLevel } from "kafkajs";
import axios from "axios";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors({ origin: true, credentials: true }));

const supabaseUrl = process.env.SUPABASE_URL || "";
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || "";
const supabase = createClient(supabaseUrl, supabaseKey);

const kafka = new Kafka({
  clientId: "streaming-service",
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
    console.log("[KAFKA] Streaming connected");
  } catch (err) {
    console.warn("[KAFKA] Streaming: Broker unavailable.");
  }
};

// --- PRIVATE SHOW ROOMS ---

app.post("/api/private-show/create", async (req, res) => {
  const { streamerId, pricePerMinute } = req.body;
  try {
    const { data, error } = await supabase
      .from("private_show")
      .insert({ streamer_id: streamerId, price_tokens: pricePerMinute, started_at: new Date() })
      .select().single();
    
    if (error) throw error;
    res.json({ success: true, roomId: data.id });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

app.post("/api/private-show/join", async (req, res) => {
  const { userId, roomId } = req.body;
  try {
    const { data: room } = await supabase.from("private_show").select("*").eq("id", roomId).single();
    if (!room) return res.status(404).json({ error: "Room not found" });

    // Deduct entry fee
    const billingResponse = await axios.post(`${process.env.BILLING_SERVICE_URL || 'http://localhost:4020'}/api/spend`, {
      userId,
      amount: room.price_tokens,
      type: "private_show",
      referenceId: roomId
    });

    if (billingResponse.data.success) {
      res.json({ success: true, signalingToken: "MOCK_WEBRTC_TOKEN" });
    } else {
      res.status(402).json({ error: "Insufficient tokens" });
    }
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

// --- RTMP INGEST SIMULATION ---

app.get("/api/ingest-points", (req, res) => {
  res.json({
    rtmpUrl: "rtmp://ingest.hexxxo.tv/live",
    streamKey: `key_${Math.random().toString(36).substr(7)}`
  });
});

// --- WEBRTC SIGNALLING & REAL-TIME ---

const server = http.createServer(app);
const wss = new WebSocketServer({ server });

const rooms = new Map<string, Set<WebSocket>>();
const activeSessions = new Map<string, { viewerId: string, interval: NodeJS.Timeout }>();

wss.on("connection", (ws, req) => {
  const urlParams = new URLSearchParams(req.url?.split("?")[1]);
  const roomId = urlParams.get("roomId") || "global";
  const userId = urlParams.get("userId");

  if (!rooms.has(roomId)) rooms.set(roomId, new Set());
  rooms.get(roomId)?.add(ws);

  // Per-minute billing logic for Private Shows
  if (roomId !== "global" && userId && !activeSessions.has(roomId)) {
    const interval = setInterval(async () => {
       try {
         const { data: room } = await supabase.from("private_show").select("*").eq("id", roomId).single();
         if (!room || room.ended_at) {
           clearInterval(interval);
           return;
         }

         const billingResponse = await axios.post(`${process.env.BILLING_SERVICE_URL || 'http://localhost:4020'}/api/spend`, {
           userId,
           amount: room.price_tokens / 10, // Example: price is per 10 mins or just per minute
           type: "private_show_usage",
           referenceId: roomId,
           targetUserId: room.streamer_id
         });

         if (!billingResponse.data.success) {
           // Insufficient funds - Kill signaling for everyone in room
           rooms.get(roomId)?.forEach(client => {
             client.send(JSON.stringify({ type: "error", message: "INSUFFICIENT_FUNDS_SESSION_TERMINATED" }));
             client.close();
           });
           clearInterval(interval);
           await supabase.from("private_show").update({ ended_at: new Date() }).eq("id", roomId);
         }
       } catch (err) {
         console.error("[BILLING] Per-minute deduction failed:", err);
       }
    }, 60000); // Every 60 seconds

    activeSessions.set(roomId, { viewerId: userId, interval });
  }

  ws.on("message", (message) => {
    try {
      const data = JSON.parse(message.toString());
      
      // Broadcast to others in the same room (Signalling)
      if (["offer", "answer", "ice-candidate", "chat"].includes(data.type)) {
        rooms.get(roomId)?.forEach(client => {
          if (client !== ws && client.readyState === WebSocket.OPEN) {
            client.send(message);
          }
        });
      }
    } catch (e) {}
  });

  ws.on("close", () => {
    rooms.get(roomId)?.delete(ws);
    if (rooms.get(roomId)?.size === 0) {
      const session = activeSessions.get(roomId);
      if (session) {
        clearInterval(session.interval);
        activeSessions.delete(roomId);
      }
    }
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "UP", service: "STREAMING_WEBRTC_RTMP" });
});

// --- ANTI-FAKE STREAM GUARDIAN ---

const checkStreamsForFakes = async () => {
  try {
    const { data: liveStreams } = await supabase
      .from("streams")
      .select("*")
      .eq("status", "live");

    if (!liveStreams) return;

    for (const stream of liveStreams) {
      // In a real scenario, we would check if chat is actually disabled in the stream settings
      // Here we simulate the metadata based on stream properties
      const metadata = {
        commentsEnabled: stream.viewer_count > 0, // Mock: fakes often have 0 active chatters
        privateShowEnabled: false, // User requested: check if private show is disabled
        tipsEnabled: true,
        streamDuration: Math.floor((Date.now() - new Date(stream.started_at).getTime()) / 60000),
        frameHash: "SIMULATED_HASH_" + stream.streamer_id.substring(0, 8)
      };

      try {
        const modResponse = await axios.post(`${process.env.MODERATION_SERVICE_URL || 'http://localhost:4060'}/api/moderate`, {
          type: "STREAM",
          content: stream.id,
          userId: stream.streamer_id,
          metadata
        });

        if (modResponse.data.status === "REJECTED") {
          console.warn(`[ANTI-FAKE] Stream ${stream.id} REJECTED: ${modResponse.data.reason}`);
          // Auto-kill or flag the stream in DB
          await supabase.from("streams").update({ status: "offline", title: "[FLAGGED] " + stream.title }).eq("id", stream.id);
        }
      } catch (err) {
        // Silent fail for moderation service unavailability
      }
    }
  } catch (err) {
    console.error("[GUARDIAN] Error checking streams:", err);
  }
};

// --- START SERVER ---

const PORT = process.env.PORT || 4100;
server.listen(PORT, async () => {
  console.log(`[Streaming] Running on port ${PORT}`);
  await connectKafka();
  
  // Start Guardian
  setInterval(checkStreamsForFakes, 60000); // Every 1 minute for high-velocity protection
});
