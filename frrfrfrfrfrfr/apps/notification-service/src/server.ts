import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import cors from "cors";
import dotenv from "dotenv";
import { Kafka, logLevel } from "kafkajs";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: { origin: "*", methods: ["GET", "POST"] }
});

// User connection mapping
io.on("connection", (socket) => {
  const userId = socket.handshake.query.userId as string;
  if (userId) {
    socket.join(userId);
    console.log(`[Socket] User ${userId} joined their notification room.`);
  }
  
  socket.on("disconnect", () => {
    console.log("[Socket] User disconnected");
  });
});

const kafka = new Kafka({
  clientId: "notification-service",
  brokers: [process.env.KAFKA_BROKER || "localhost:9092"],
  retry: { initialRetryTime: 100, retries: 0 },
  logLevel: logLevel.NOTHING
});

const consumer = kafka.consumer({ groupId: "notification-group" });

const run = async () => {
  try {
    await consumer.connect();
    await consumer.subscribe({
      topics: [
        "user.kyc.status_updated",
        "messaging.message_sent",
        "social.post_liked",
        "dating.match",
        "billing.tip",
        "social.follow",
        "streaming.live_started"
      ],
      fromBeginning: false
    });

    await consumer.run({
      eachMessage: async ({ topic, message }) => {
        const payload = JSON.parse(message.value?.toString() || "{}");
        const targetUserId = payload.userId || payload.receiverId || payload.followingId;

        let notification = {
          id: Math.random().toString(36).substr(2, 9),
          title: "System Alert",
          message: payload.message || "Nowa aktywność",
          type: topic,
          timestamp: new Date().toISOString()
        };

        // Personalize based on topic
        if (topic === "billing.tip") {
           notification.title = "Otrzymano napiwek!";
           notification.message = `Twoje saldo wzrosło o ${payload.amount} tokenów.`;
        } else if (topic === "dating.match") {
           notification.title = "Nowe dopasowanie! ❤️";
           notification.message = `Masz nową parę z ${payload.partnerName || "kimś wyjątkowym"}!`;
        } else if (topic === "messaging.message_sent") {
           notification.title = "Nowa wiadomość 💬";
           notification.message = `${payload.senderName || "Użytkownik"} wysłał Ci wiadomość.`;
        } else if (topic === "streaming.live_started") {
           notification.title = "Live rozpoczął się! 🎥";
           notification.message = `${payload.modelName || "Modelka"} nadaje teraz na żywo!`;
        }

        if (targetUserId) {
          io.to(targetUserId).emit("new_notification", notification);
        } else {
          io.emit("new_notification", notification); // Broadcast as fallback
        }
      },
    });
  } catch (e) {
    console.warn("[KAFKA] Notification Service: Operating in limited mode.");
  }
};

app.get("/health", (req, res) => {
  res.json({ status: "UP", service: "NOTIFICATION_SERVICE_PUSH" });
});

app.post("/api/notify", (req, res) => {
  const { userId, title, message } = req.body;
  const notification = {
    id: Math.random().toString(36).substr(2, 9),
    title: title || "HEXXXO Broadcast",
    message: message || "Nowy alert systemowy.",
    timestamp: new Date().toISOString()
  };

  if (userId) io.to(userId).emit("new_notification", notification);
  else io.emit("new_notification", notification);
  
  res.json({ success: true });
});

const PORT = process.env.PORT || 4070;
httpServer.listen(PORT, async () => {
  console.log(`[Notification Service] WebSocket Server running on port ${PORT}`);
  run().catch(console.error);
});
