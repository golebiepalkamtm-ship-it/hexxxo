"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fastify_1 = __importDefault(require("fastify"));
const helmet_1 = __importDefault(require("@fastify/helmet"));
const cors_1 = __importDefault(require("@fastify/cors"));
const rate_limit_1 = __importDefault(require("@fastify/rate-limit"));
const http_proxy_1 = __importDefault(require("@fastify/http-proxy"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const fastify = (0, fastify_1.default)({
    logger: {
        level: process.env.NODE_ENV === "production" ? "info" : "debug",
    },
    trustProxy: true, // We will be behind an AWS ALB or Cloudflare
});
// WAF & Security Middlewares
fastify.register(helmet_1.default, {
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'", "'unsafe-inline'"],
            imgSrc: ["'self'", "data:", "https://*.s3.amazonaws.com"],
        },
    },
});
fastify.register(cors_1.default, {
    origin: (origin, callback) => {
        if (!origin) {
            callback(null, true);
            return;
        }
        const allowedOrigins = new Set([
            "http://localhost:3040",
            "http://127.0.0.1:3040",
            "http://localhost:3100",
            "http://192.168.18.13:3040",
        ]);
        const isPrivateNetworkOrigin = /^https?:\/\/(localhost|127\.0\.0\.1|192\.168\.\d{1,3}\.\d{1,3}|10\.\d{1,3}\.\d{1,3}\.\d{1,3}|172\.(1[6-9]|2\d|3[0-1])\.\d{1,3}\.\d{1,3})(:\d+)?$/i.test(origin);
        callback(null, allowedOrigins.has(origin) || isPrivateNetworkOrigin);
    },
    credentials: true,
});
fastify.register(rate_limit_1.default, {
    max: 100,
    timeWindow: "1 minute",
    errorResponseBuilder: (req, context) => ({
        code: 429,
        error: "Too Many Requests",
        message: `Opóźnienie WAF: Osiągnięto limit zapytań (max ${context.max}). Kliencie, zwolnij!`,
        date: new Date(),
    }),
});
// Zgodnie z architekturą, rejestrujemy proksowanie do wewnętrznych mikroserwisów
// Przykład routingu do Auth Service (KYC i Login)
fastify.register(http_proxy_1.default, {
    upstream: process.env.AUTH_SERVICE_URL || "http://localhost:4001",
    prefix: "/api/v1/auth",
    rewritePrefix: "/api", // Opcjonalnie: przepisz URL przekazywany do mikroserwisu
});
fastify.register(http_proxy_1.default, {
    upstream: process.env.DATING_SERVICE_URL || "http://localhost:4002",
    prefix: "/api/v1/dating",
    rewritePrefix: "/api",
});
// Proxy dla Streaming Service - Omija rate limiting dla WebSockets
fastify.register(http_proxy_1.default, {
    upstream: process.env.STREAMING_SERVICE_URL || "http://localhost:4003",
    prefix: "/api/v1/stream",
    rewritePrefix: "/api",
    websocket: true, // Pozwól na przepływ WebSocket Signalling
});
fastify.register(http_proxy_1.default, {
    upstream: process.env.CLASSIFIEDS_SERVICE_URL || "http://localhost:4004",
    prefix: "/api/v1/classifieds",
    rewritePrefix: "/api",
});
fastify.register(http_proxy_1.default, {
    upstream: process.env.BILLING_SERVICE_URL || "http://localhost:4005",
    prefix: "/api/v1/billing",
    rewritePrefix: "/api",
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
    }
    catch (err) {
        fastify.log.error(err);
        process.exit(1);
    }
};
start();
