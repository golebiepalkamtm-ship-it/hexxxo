import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import cors from "cors";
import dotenv from "dotenv";
import { Kafka, logLevel } from "kafkajs";
import { createClient } from "@supabase/supabase-js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

const supabaseUrl = process.env.SUPABASE_URL || "";
const supabaseKey = process.env.SUPABASE_ANON_KEY || "";
const supabase = createClient(supabaseUrl, supabaseKey);

const kafka = new Kafka({
  clientId: "messaging-service",
  brokers: [process.env.KAFKA_BROKER || "localhost:9092"],
  retry: {
    initialRetryTime: 100,
    retries: 0
  },
  logLevel: logLevel.NOTHING
});

const producer = kafka.producer();
let isKafkaConnected = false;

const connectKafka = async () => {
  try {
    await producer.connect();
    isKafkaConnected = true;
    console.log("[KAFKA] Messaging Service Producer connected");
  } catch (err) {
    console.warn("[KAFKA] Messaging Service: Broker unavailable, event publishing disabled.");
  }
};

io.on("connection", (socket) => {
  console.log(`[Messaging] User connected: ${socket.id}`);

  socket.on("send_message", async (data) => {
    const { sender_id, receiver_id, message_text, media_url } = data;
    console.log("[Messaging] Message received:", data);
    
    try {
      // 1. Persist to Supabase
      const { data: msg, error } = await supabase
        .from("messages")
        .insert({
          sender_id,
          receiver_id,
          message_text,
          media_url
        })
        .select()
        .single();

      if (error) throw error;

      // 2. Broadcast to target (in a real app, join rooms based on userId)
      io.emit("receive_message", msg);

      // 3. Persist event to Kafka (only if connected)
      if (isKafkaConnected) {
        await producer.send({
          topic: "messaging.message_sent",
          messages: [{ value: JSON.stringify(msg) }]
        });
      }
    } catch (e) {
      console.error("[Messaging] Failed to process message", e);
    }
  });

  socket.on("disconnect", () => {
    console.log(`[Messaging] User disconnected: ${socket.id}`);
  });
});

app.get("/api/conversations", async (req, res) => {
  const userId = req.query.userId as string;
  try {
    // Basic distinct conversations query (could be optimized)
    const { data: conversations, error } = await supabase
      .from("messages")
      .select(`
        id, 
        message_text, 
        created_at,
        sender:profiles!sender_id(username),
        receiver:profiles!receiver_id(username)
      `)
      .or(`sender_id.eq.${userId},receiver_id.eq.${userId}`)
      .order("created_at", { ascending: false });

    if (error) throw error;

    res.json(conversations || []);
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/health", (req, res) => {
  res.json({ status: "UP", service: "MESSAGING_SERVICE" });
});

const PORT = process.env.PORT || 4050;
httpServer.listen(PORT, async () => {
  console.log(`[Messaging Service] Running on port ${PORT}`);
  await connectKafka();
});
