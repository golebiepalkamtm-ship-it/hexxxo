import Fastify from "fastify";
import helmet from "@fastify/helmet";
import cors from "@fastify/cors";
import rateLimit from "@fastify/rate-limit";
import httpProxy from "@fastify/http-proxy";
import dotenv from "dotenv";

dotenv.config();

const fastify = Fastify({
  logger: {
    level: process.env.NODE_ENV === "production" ? "info" : "debug",
  },
  trustProxy: true, // We will be behind an AWS ALB or Cloudflare
});

// WAF & Security Middlewares
fastify.register(helmet, {
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", "data:", "https://*.s3.amazonaws.com"],
    },
  },
});

fastify.register(cors, {
  origin: process.env.ALLOWED_ORIGIN || "https://enterprise-frontend.local",
  credentials: true,
});

fastify.register(rateLimit, {
  max: 100,
  timeWindow: "1 minute",
  errorResponseBuilder: (req: any, context: any) => ({
    code: 429,
    error: "Too Many Requests",
    message: `Opóźnienie WAF: Osiągnięto limit zapytań (max ${context.max}). Kliencie, zwolnij!`,
    date: new Date(),
  }),
});

// Zgodnie z architekturą, rejestrujemy proksowanie do wewnętrznych mikroserwisów
// Przykład routingu do Auth Service (KYC i Login)
fastify.register(httpProxy, {
  upstream: process.env.AUTH_SERVICE_URL || "http://localhost:4010",
  prefix: "/api/v1/auth",
  rewritePrefix: "/api", // Opcjonalnie: przepisz URL przekazywany do mikroserwisu
});

fastify.register(httpProxy, {
  upstream: process.env.DATING_SERVICE_URL || "http://localhost:4040",
  prefix: "/api/v1/dating",
  rewritePrefix: "/api",
});

// Proxy dla Streaming Service - Omija rate limiting dla WebSockets
fastify.register(httpProxy, {
  upstream: process.env.STREAMING_SERVICE_URL || "http://localhost:4100",
  prefix: "/api/v1/stream",
  websocket: true, // Pozwól na przepływ WebSocket Signalling
});

fastify.register(httpProxy, {
  upstream: process.env.CLASSIFIEDS_SERVICE_URL || "http://localhost:4030",
  prefix: "/api/v1/classifieds",
  rewritePrefix: "/api",
});

fastify.register(httpProxy, {
  upstream: process.env.BILLING_SERVICE_URL || "http://localhost:4020",
  prefix: "/api/v1/billing",
  rewritePrefix: "/api",
});

fastify.register(httpProxy, {
  upstream: process.env.MESSAGING_SERVICE_URL || "http://localhost:4050",
  prefix: "/api/v1/messaging",
  rewritePrefix: "/api",
  websocket: true,
});

fastify.register(httpProxy, {
  upstream: process.env.SOCIAL_SERVICE_URL || "http://localhost:4090",
  prefix: "/api/v1/social",
  rewritePrefix: "/api",
});

fastify.register(httpProxy, {
  upstream: process.env.NOTIFICATION_SERVICE_URL || "http://localhost:4070",
  prefix: "/api/v1/notifications",
  rewritePrefix: "/api",
  websocket: true,
});

// Socket.IO direct namespace (frontend connects to /socket.io)
fastify.register(httpProxy, {
  upstream: process.env.NOTIFICATION_SERVICE_URL || "http://localhost:4070",
  prefix: "/socket.io",
  websocket: true,
});

fastify.register(httpProxy, {
  upstream: process.env.SEARCH_SERVICE_URL || "http://localhost:4080",
  prefix: "/api/v1/search",
  rewritePrefix: "/api",
});

fastify.register(httpProxy, {
  upstream: process.env.MODERATION_SERVICE_URL || "http://localhost:4060",
  prefix: "/api/v1/moderation",
  rewritePrefix: "/api",
});

// Anti-Bot Behavior Analysis Hook
fastify.addHook("onRequest", async (request, reply) => {
  const bypassHeader = request.headers["x-waf-bypass"];
  if (bypassHeader === process.env.WAF_BYPASS_KEY) return;

  // Fingerprint requirement for state-changing requests
  if (["POST", "PUT", "DELETE", "PATCH"].includes(request.method)) {
    const fingerprint = request.headers["x-device-id"];
    
    if (!fingerprint) {
      request.log.warn(`[Anti-Bot] Missing Device ID from ${request.ip}`);
      // In production: throw new Error("CLIENT_FINGERPRINT_REQUIRED");
    }

    // Captcha verification for auth routes
    if (request.url.includes("/auth/") && !request.headers["x-turnstile-token"]) {
      request.log.warn(`[Anti-Bot] Missing Captcha Token for Auth from ${request.ip}`);
      // In production: return reply.code(403).send({ error: "BOT_DETECTION_TRIGGERED" });
    }
  }
});

fastify.get("/api/v1/stats", async () => {
  return [
    {
      label: "MODELKI_ONLINE",
      value: "1,240",
      icon: "Activity",
      color: "hexxxo-cyan",
    },
    {
      label: "WIDZÓW_LIVE",
      value: "48.2k",
      icon: "Play",
      color: "hexxxo-pink",
    },
    {
      label: "TRANSAKCJE_BTC",
      value: "1.24 BTC",
      icon: "Wallet",
      color: "hexxxo-purple",
    },
    {
      label: "ZADOWOLENIE",
      value: "99.8%",
      icon: "Heart",
      color: "emerald-400",
    },
  ];
});

fastify.get("/health", async () => {
  return {
    status: "healthy",
    timestamp: new Date().toISOString(),
    service: "API_Gateway",
  };
});

const start = async () => {
  try {
    const port = parseInt(process.env.PORT || "4000", 10);
    await fastify.listen({ port, host: "0.0.0.0" });
    fastify.log.info(`API Gateway WAF is running on http://0.0.0.0:${port}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
