/**
 * Klient API dla HEXXXO
 * Zarządza komunikacją z API Gateway (port 5000)
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
const API_V1 = "/api/v1";

interface FetchOptions<T = unknown> extends RequestInit {
  data?: T;
  signal?: AbortSignal;
}

type Primitive = string | number | boolean;
type WithTurnstileToken = { turnstileToken?: string };

export interface User {
  id: string;
  name: string;
  avatar: string;
  roles: string[];
  kycVerified: boolean;
}

export interface Stream {
  id: string;
  title: string;
  thumbnailUrl?: string;
  currentViewers: number;
  category?: string;
  isPremium?: boolean;
  streamerId?: string;
}

export interface Profile {
  id: string;
  name: string;
  full_name?: string;
  age: number;
  city: string;
  location?: string;
  img: string;
  avatar_url?: string;
  bio?: string;
  interests?: string[];
  photos?: string[];
}

export interface Ad {
  id: number;
  city: string;
  price: string;
  type: string;
  name: string;
  img: string;
  age?: number;
}

export interface Wallet {
  balance: number;
  tokens?: number; // alias for UI
  btc: number;
  currency: string;
  transactions?: Transaction[];
}

export interface Transaction {
  id: string;
  amount: number;
  type: string;
  timestamp: string;
}

export interface SwipeCard {
  id: string;
  name: string;
  img: string;
  distance: string;
  age?: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface Message {
  id: string;
  content: string;
  senderId: string;
  timestamp: string;
}

export interface Conversation {
  id: string;
  lastMessage: string;
  timestamp: string;
  sender: string;
}

export interface SocialPost {
  id: string;
  userId: string;
  userName: string;
  type: "POST" | "PHOTO" | "VIDEO";
  content: string;
  imageUrl?: string;
  likes: number;
  comments: number;
  timestamp: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: string;
  timestamp: string;
}

export interface SearchResult {
  id: string;
  type: "PROFILE" | "STREAM" | "AD";
  name: string;
  category: string;
  city: string;
}

/**
 * Generyczna funkcja pobierająca dane
 */
export async function apiFetch<TResponse, TBody = unknown>(
  endpoint: string,
  options: FetchOptions<TBody> = {},
  useV1 = true,
): Promise<TResponse> {
  const { data, ...init } = options;

  const headers = new Headers(init.headers);
  if (data && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  // Security Headers for Gateway WAF
  if (typeof window !== "undefined") {
    const deviceId = localStorage.getItem("hexxxo_device_id") || `W_${Math.random().toString(36).substr(2, 9)}`;
    if (!localStorage.getItem("hexxxo_device_id")) localStorage.setItem("hexxxo_device_id", deviceId);
    headers.set("x-device-id", deviceId);
    
    if (data && typeof data === "object" && "turnstileToken" in (data as WithTurnstileToken)) {
      const token = (data as WithTurnstileToken).turnstileToken;
      if (token) headers.set("x-turnstile-token", token);
    }
  }

  const baseUrl = useV1 ? `${API_BASE_URL}${API_V1}` : API_BASE_URL;
  let url = `${baseUrl}${endpoint}`;

  // Handle URL parameters for GET requests (simple implementation)
  if (init.method === "GET" && data && typeof data === "object") {
    const params = new URLSearchParams(data as Record<string, string>).toString();
    if (params) url += `?${params}`;
  }

  const response = await fetch(url, {
    ...init,
    headers,
    body: data && init.method !== "GET" ? JSON.stringify(data) : init.body,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData.message ||
        `API Error: ${response.status} ${response.statusText}`,
    );
  }

  return response.json();
}

/**
 * Serwis autoryzacji
 */
export const authService = {
  getMe: () => apiFetch<User, void>("/auth/me"),
  login: (credentials: LoginCredentials) =>
    apiFetch<{ success: boolean }, LoginCredentials>("/auth/login", {
      method: "POST",
      data: credentials,
    }),
  register: (data: RegisterPayload) =>
    apiFetch<{ success: boolean; data: RegisterPayload }, RegisterPayload>("/auth/register", {
      method: "POST",
      data,
    }),
  verifyKyc: (kycData: KycPayload) =>
    apiFetch<{ success: boolean }, KycPayload>("/auth/kyc/verify", {
      method: "POST",
      data: kycData,
    }),
};

/**
 * Serwis randkowy (dating)
 */
export const datingService = {
  getProfiles: () => apiFetch<Profile[]>("/dating/profiles"),
  getProfileById: (id: string) => apiFetch<Profile>(`/dating/profile/${id}`),
  getSwipeCards: () => apiFetch<SwipeCard[]>("/dating/swipe-cards"),
  like: (fromUserId: string, toUserId: string) =>
    apiFetch<{ success: boolean; match: boolean }>("/dating/like", {
      method: "POST",
      data: { fromUserId, toUserId },
    }),
  dislike: (fromUserId: string, toUserId: string) =>
    apiFetch<{ success: boolean }>("/dating/dislike", {
      method: "POST",
      data: { fromUserId, toUserId },
    }),
  superLike: (fromUserId: string, toUserId: string) =>
    apiFetch<{ success: boolean }>("/dating/super-like", {
      method: "POST",
      data: { fromUserId, toUserId },
    }),
  getMatches: (userId: string) =>
    apiFetch<Profile[]>(`/dating/matches/${userId}`),
  getProfile: (userId: string) =>
    apiFetch<Profile>(`/dating/profile/${userId}`),
};

/**
 * Serwis streamingowy (showup)
 */
export const streamingService = {
  getStreams: () => apiFetch<Stream[]>("/stream/streams"),
  getLiveStreams: () => apiFetch<Stream[]>("/stream/streams/live"),
  getStreamById: (id: string) => apiFetch<Stream>(`/stream/stream/${id}`),
  createPrivateShow: (streamerId: string, pricePerMinute: number) =>
    apiFetch<{ success: boolean; roomId: string }>("/stream/private-show/create", {
      method: "POST",
      data: { streamerId, pricePerMinute },
    }),
  joinPrivateShow: (userId: string, roomId: string) =>
    apiFetch<{ success: boolean; signalingToken: string }>("/stream/private-show/join", {
      method: "POST",
      data: { userId, roomId },
    }),
  sendTip: (streamId: string, userId: string, amount: number, message: string) =>
    apiFetch<{ success: boolean }>("/stream/stream/tip", {
      method: "POST",
      data: { streamId, userId, amount, message },
    }),
};

/**
 * Serwis ogłoszeniowy (eskort)
 */
export const classifiedsService = {
  getAds: (category?: string, city?: string) => 
    apiFetch<Ad[]>("/classifieds/ads", {
      method: "GET",
      data: { category, city },
    }),
  getAd: (adId: string) => apiFetch<Ad>(`/classifieds/ads/${adId}`),
  createAd: (userId: string, data: Partial<Ad>) =>
    apiFetch<{ success: boolean; ad: Ad }>("/classifieds/ads/create", {
      method: "POST",
      data: { userId, ...data },
    }),
  getCategories: () => apiFetch<Array<{ id: string; name: string; icon: string }>>("/classifieds/categories"),
};

/**
 * Serwis płatności (wallet)
 */
export const billingService = {
  getWallet: () => apiFetch<Wallet, void>("/billing/wallet"),
  recharge: (amount: number, method: string) =>
    apiFetch<{ success: boolean; newBalance: number }, { amount: number; method: string }>("/billing/recharge", {
      method: "POST",
      data: { amount, method },
    }),
  rechargeBlik: (amount: number, code: string) =>
    apiFetch<{ success: boolean; newBalance: number }, { amount: number; code: string }>("/billing/recharge/blik", {
      method: "POST",
      data: { amount, code },
    }),
  rechargeCard: (amount: number, cardNumber: string, cvv: string, expiry: string) =>
    apiFetch<{ success: boolean; newBalance: number }, { amount: number; cardNumber: string; cvv: string; expiry: string }>(
      "/billing/recharge/card",
      {
        method: "POST",
        data: { amount, cardNumber, cvv, expiry },
      },
    ),
  rechargeCrypto: (amount: number) =>
    apiFetch<{ success: boolean; depositAddress: string; amountCrypto: number }, { amount: number }>(
      "/billing/recharge/crypto",
      {
        method: "POST",
        data: { amount },
      },
    ),
  getModelEarnings: (modelId: string) =>
    apiFetch<ModelEarnings, void>(`/billing/model/earnings?modelId=${modelId}`),
};

export type RegisterPayload = {
  email?: string;
  password?: string;
  turnstileToken?: string;
} & Partial<Record<string, Primitive>>;

export type KycPayload = {
  documentType?: string;
  documentNumber?: string;
  country?: string;
} & Partial<Record<string, Primitive>>;

export interface ModelEarnings {
  total: number;
  today: number;
  history: Array<{
    id?: string;
    amount: number;
    currency?: string;
    date: string;
    type?: string;
  }>;
}

/**
 * Serwis komunikacji (messaging)
 */
export const messagingService = {
  getConversations: () => apiFetch<Conversation[]>("/messaging/conversations"),
};

/**
 * Serwis społecznościowy (social)
 */
export const socialService = {
  getFeed: () => apiFetch<SocialPost[]>("/social/feed"),
  likePost: (postId: string) =>
    apiFetch<{ success: boolean }>("/social/like", {
      method: "POST",
      data: { postId, userId: "me" },
    }),
  unlikePost: (postId: string) =>
    apiFetch<{ success: boolean }>("/social/unlike", {
      method: "POST",
      data: { postId, userId: "me" },
    }),
  createPost: (content: string, mediaUrls: string[] = []) =>
    apiFetch<{ success: boolean; post: SocialPost }>("/social/posts/create", {
      method: "POST",
      data: { userId: "me", content, mediaUrls },
    }),
  uploadMedia: (file: File, type: "photo" | "video" = "photo") => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("userId", "me");
    formData.append("type", type);
    return apiFetch<{ success: boolean; url: string; mediaId: string }>("/social/media/upload", {
      method: "POST",
      body: formData, // apiFetch handles body if provided
    });
  },
  getComments: (postId: string) =>
    apiFetch<Array<{ id: string; content: string; userName: string; timestamp: string }>>(`/social/comments/${postId}`),
  createComment: (postId: string, content: string) =>
    apiFetch<{ success: boolean }>("/social/comments/create", {
      method: "POST",
      data: { postId, userId: "me", content },
    }),
};

/**
 * Serwis powiadomień (notifications)
 */
export const notificationService = {
  getNotifications: () => apiFetch<Notification[]>("/notifications/list"),
};

/**
 * Serwis wyszukiwania (search)
 */
export const searchService = {
  search: (query: string, type?: string, city?: string) =>
    apiFetch<SearchResult[]>("/search/search", {
      method: "GET",
      data: { query, type, city },
    }),
  getSuggestions: (q: string) =>
    apiFetch<string[]>("/search/suggestions", {
      method: "GET",
      data: { q },
    }),
};

/**
 * Serwis systemowy (API Gateway)
 */
export const systemService = {
  checkHealth: () =>
    apiFetch<{ status: string; service: string }>(
      "/health",
      { method: "GET" },
      false,
    ),
  getStats: () =>
    apiFetch<
      Array<{ label: string; value: string; icon: string; color: string }>
    >("/stats"),
};
