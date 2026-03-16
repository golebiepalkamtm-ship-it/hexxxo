# UX/UI Design Proposal
## Platforma Społecznościowa dla Dorosłych

---

## 1. ARCHITEKTURA INFORMACJI

### Główna nawigacja (Desktop)

```
┌─────────────────────────────────────────────────────────┐
│  [LOGO]  [Feed] [Discover] [Live] [Messages] [Profile]  │
│                                    [Search] [Wallet] [🔔]│
└─────────────────────────────────────────────────────────┘
```

### Bottom Navigation (Mobile)

```
┌─────────────────────────────────────────────────────────┐
│  [🏠 Feed] [🔥 Discover] [▶️ Live] [💬 Chat] [👤 Me]    │
└─────────────────────────────────────────────────────────┘
```

---

## 2. KLUCZOWE EKRANY

### 2.1 Dashboard / Feed (/)

**Cel:** Centrum aktywności użytkownika

**Layout:**
```
┌──────────────┬─────────────────────────┬──────────────┐
│              │                         │              │
│   SIDEBAR    │      MAIN FEED          │   SIDEBAR    │
│   (Menu)     │                         │   (Trends)   │
│              │  ┌──────────────────┐   │              │
│  • Feed      │  │ Story Bar        │   │ • Top Live   │
│  • Discover  │  └──────────────────┘   │ • Trending   │
│  • Live      │                         │ • Suggested  │
│  • Dating    │  ┌──────────────────┐   │              │
│  • Messages  │  │ Post Card        │   │              │
│  • Wallet    │  │ [@user]          │   │              │
│              │  │ [image/video]    │   │              │
│              │  │ [❤️ 👍 💬 🎁]    │   │              │
│              │  └──────────────────┘   │              │
│              │                         │              │
└──────────────┴─────────────────────────┴──────────────┘
```

**Komponenty:**
- **Story Bar** (Instagram-style) - aktywne transmisje + stories
- **Post Cards** - infinite scroll feed
- **Quick Actions** - floating button (+ New Post, Go Live)
- **Live Indicator** - pulsujący badge dla aktywnych streamów

---

### 2.2 Discover / Swipe (/erodate)

**Cel:** Poznawanie nowych osób (Tinder-style)

**Layout:**
```
┌─────────────────────────────────────────────────────────┐
│  [Filters: 📍 Location | 🎂 Age | ⚧️ Gender | ⭐ Verified]│
├─────────────────────────────────────────────────────────┤
│                                                         │
│              ┌─────────────────────┐                    │
│              │                     │                    │
│              │   [Profile Card]    │                    │
│              │                     │                    │
│              │   Photo Gallery     │                    │
│              │   @username, 24     │                    │
│              │   📍 Warsaw         │                    │
│              │   "Bio text..."     │                    │
│              │                     │                    │
│              └─────────────────────┘                    │
│                                                         │
│         [❌ Pass]  [⭐ Super]  [❤️ Like]                 │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

**Interakcje:**
- Swipe left = Pass
- Swipe right = Like
- Swipe up = Super Like
- Tap = Full profile view

**Animacje:**
- Smooth card transitions (Framer Motion)
- Particle effects on match
- Haptic feedback (mobile)

---

### 2.3 Live Streaming (/showup)

**Cel:** Odkrywanie i oglądanie transmisji live

**Grid View:**
```
┌─────────────────────────────────────────────────────────┐
│  [🔴 Live Now] [Categories ▼] [Sort: Viewers ▼]         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐             │
│  │ [LIVE]   │  │ [LIVE]   │  │ [LIVE]   │             │
│  │ Thumbnail│  │ Thumbnail│  │ Thumbnail│             │
│  │ 👁️ 1.2k  │  │ 👁️ 856   │  │ 👁️ 432   │             │
│  │ @user1   │  │ @user2   │  │ @user3   │             │
│  └──────────┘  └──────────┘  └──────────┘             │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

**Player View:**
```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│                  [VIDEO PLAYER]                         │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │ @streamer_name  [Follow] [🎁 Tip]               │   │
│  │ 👁️ 1,234 viewers                                │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │ LIVE CHAT                                       │   │
│  │ user1: Amazing! 🔥                              │   │
│  │ user2: Tipped 50 tokens 💰                      │   │
│  │ user3: Love this stream ❤️                      │   │
│  │ [Type message...]                    [Send]    │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  [💰 Goal: 1000/5000 tokens] ████░░░░░░ 20%            │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

**Features:**
- Picture-in-Picture mode
- Tip animations (confetti, fireworks)
- Goal progress bar
- Private show request button
- Theater/Fullscreen modes

---

### 2.4 Marketplace (/eskort, /zbiornik)

**Cel:** Przeglądanie ogłoszeń usług

**Grid Layout:**
```
┌─────────────────────────────────────────────────────────┐
│  [Categories] [Location ▼] [Price ▼] [Verified Only ☑️] │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐             │
│  │ [Photo]  │  │ [Photo]  │  │ [Photo]  │             │
│  │ ✅ Name  │  │ ✅ Name  │  │ Name     │             │
│  │ 📍 City  │  │ 📍 City  │  │ 📍 City  │             │
│  │ 💰 $$    │  │ 💰 $$$   │  │ 💰 $$    │             │
│  └──────────┘  └──────────┘  └──────────┘             │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

**Detail View:**
```
┌─────────────────────────────────────────────────────────┐
│  [← Back]                                    [⭐ Save]   │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │         [Photo Gallery Carousel]                │   │
│  │              (swipeable)                        │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ✅ @username, 25  📍 Warsaw, Poland                    │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │ ABOUT                                           │   │
│  │ Description text...                             │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │ SERVICES & PRICING                              │   │
│  │ • Service 1 .......... 200 PLN                  │   │
│  │ • Service 2 .......... 350 PLN                  │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  [💬 Contact] [🎁 Send Gift] [⚠️ Report]                │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

### 2.5 Messages (/messages)

**Cel:** Prywatna komunikacja

**Layout:**
```
┌──────────────┬─────────────────────────────────────────┐
│              │                                         │
│ CONVERSATIONS│  [Chat with @username]                  │
│              │  ┌─────────────────────────────────┐   │
│ ┌──────────┐ │  │ Them: Hey! 👋                   │   │
│ │ @user1   │ │  │ 10:23                           │   │
│ │ New msg  │ │  └─────────────────────────────────┘   │
│ └──────────┘ │                                         │
│              │  ┌─────────────────────────────────┐   │
│ ┌──────────┐ │  │                    You: Hi! 😊  │   │
│ │ @user2   │ │  │                           10:24 │   │
│ │ 2h ago   │ │  └─────────────────────────────────┘   │
│ └──────────┘ │                                         │
│              │  ┌─────────────────────────────────┐   │
│              │  │ [Type message...]      [📷][🎁] │   │
│              │  └─────────────────────────────────┘   │
│              │                                         │
└──────────────┴─────────────────────────────────────────┘
```

**Features:**
- Real-time typing indicators
- Read receipts
- Photo/Video sharing
- Gift sending (tokens)
- Voice messages
- Emoji reactions

---

### 2.6 Profile (/profile)

**Cel:** Zarządzanie profilem użytkownika

**Layout:**
```
┌─────────────────────────────────────────────────────────┐
│  [Cover Photo]                                          │
│                                                         │
│     [Avatar]  @username  ✅                             │
│               Bio text here...                          │
│               📍 Location | 🎂 Age                      │
│                                                         │
│  [Edit Profile] [Share] [Settings]                      │
├─────────────────────────────────────────────────────────┤
│  [Photos] [Videos] [Live History] [Stats]               │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐                  │
│  │Photo1│ │Photo2│ │Photo3│ │Photo4│                  │
│  └──────┘ └──────┘ └──────┘ └──────┘                  │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │ STATS                                           │   │
│  │ 👥 Followers: 1.2k                              │   │
│  │ 👁️ Profile Views: 5.4k                          │   │
│  │ ⭐ Rating: 4.8/5                                │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

### 2.7 Wallet (/wallet)

**Cel:** Zarządzanie tokenami i płatnościami

**Layout:**
```
┌─────────────────────────────────────────────────────────┐
│  💰 YOUR BALANCE                                        │
│                                                         │
│     ┌─────────────────────────────────────────────┐    │
│     │         1,250 TOKENS                        │    │
│     │         ≈ $125.00 USD                       │    │
│     └─────────────────────────────────────────────┘    │
│                                                         │
│  [💳 Buy Tokens] [📊 Transaction History]               │
├─────────────────────────────────────────────────────────┤
│  PACKAGES                                               │
│                                                         │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐               │
│  │ 100 🪙   │ │ 500 🪙   │ │ 1000 🪙  │               │
│  │ $10      │ │ $45      │ │ $80      │               │
│  │          │ │ 10% OFF  │ │ 20% OFF  │               │
│  └──────────┘ └──────────┘ └──────────┘               │
│                                                         │
├─────────────────────────────────────────────────────────┤
│  RECENT TRANSACTIONS                                    │
│                                                         │
│  • Tip to @streamer1 ............. -50 🪙  (2h ago)    │
│  • Private show with @model2 ..... -200 🪙 (1d ago)    │
│  • Purchased package ............. +500 🪙 (2d ago)    │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## 3. KLUCZOWE KOMPONENTY UI

### 3.1 Story Bar (Instagram-style)

```jsx
<div className="flex gap-3 overflow-x-auto pb-4">
  <StoryCircle live={true} user="@user1" />
  <StoryCircle live={true} user="@user2" />
  <StoryCircle live={false} user="@user3" />
</div>
```

**Features:**
- Pulsujący border dla live streamów
- Avatar z gradientem
- Badge "LIVE" dla aktywnych transmisji

---

### 3.2 Post Card

```jsx
<Card>
  <CardHeader>
    <Avatar src={user.avatar} />
    <UserInfo name={user.name} verified={user.verified} />
    <Timestamp time="2h ago" />
  </CardHeader>
  <CardMedia src={post.media} />
  <CardActions>
    <LikeButton count={post.likes} />
    <CommentButton count={post.comments} />
    <ShareButton />
    <TipButton />
  </CardActions>
</Card>
```

---

### 3.3 Live Stream Card

```jsx
<LiveCard>
  <Thumbnail src={stream.thumbnail}>
    <LiveBadge viewers={stream.viewers} />
  </Thumbnail>
  <StreamInfo>
    <Avatar src={streamer.avatar} />
    <StreamerName>{streamer.name}</StreamerName>
    <Category>{stream.category}</Category>
  </StreamInfo>
</LiveCard>
```

**Hover Effect:**
- Auto-play preview (muted)
- Quick actions overlay (Follow, Tip)

---

### 3.4 Notification Toast

```jsx
<Toast type="tip">
  <Avatar src={user.avatar} />
  <Message>@user sent you 50 tokens! 💰</Message>
  <Action>View</Action>
</Toast>
```

**Typy:**
- New message
- New follower
- Tip received
- Match found
- Stream started

---

## 4. ANIMACJE & MICRO-INTERACTIONS

### 4.1 Kluczowe Animacje (Framer Motion)

```jsx
// Page transitions
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: -20 }}
  transition={{ duration: 0.3 }}
/>

// Like button
<motion.button
  whileTap={{ scale: 0.9 }}
  whileHover={{ scale: 1.1 }}
/>

// Tip animation
<motion.div
  animate={{ y: -100, opacity: 0 }}
  transition={{ duration: 1 }}
/>
```

---

### 4.2 Loading States

- **Skeleton screens** dla content loading
- **Shimmer effect** dla image placeholders
- **Spinner** dla actions (Follow, Send)
- **Progress bars** dla uploads

---

### 4.3 Gesture Support (Mobile)

- **Pull to refresh** - feed refresh
- **Swipe to delete** - conversations
- **Long press** - context menu
- **Pinch to zoom** - photos

---

## 5. DESIGN SYSTEM

### 5.1 Color Palette

```css
/* Primary Colors */
--hexxxo-cyan: #00D9FF
--hexxxo-pink: #FF006E
--hexxxo-purple: #8B5CF6

/* Neutrals */
--bg-dark: #0A0A0F
--bg-card: #1A1A24
--text-primary: #FFFFFF
--text-secondary: #A0A0B0

/* Status */
--success: #10B981
--warning: #F59E0B
--error: #EF4444
--live: #FF0000
```

---

### 5.2 Typography

```css
/* Headings */
h1: 2.5rem / 700 / Inter
h2: 2rem / 700 / Inter
h3: 1.5rem / 600 / Inter

/* Body */
body: 1rem / 400 / Inter
small: 0.875rem / 400 / Inter

/* Special */
.username: 1rem / 600 / Inter
.badge: 0.75rem / 700 / Inter
```

---

### 5.3 Spacing System

```css
--space-1: 0.25rem  /* 4px */
--space-2: 0.5rem   /* 8px */
--space-3: 0.75rem  /* 12px */
--space-4: 1rem     /* 16px */
--space-6: 1.5rem   /* 24px */
--space-8: 2rem     /* 32px */
```

---

## 6. RESPONSYWNOŚĆ

### Breakpoints

```css
/* Mobile First */
sm: 640px   /* Mobile landscape */
md: 768px   /* Tablet */
lg: 1024px  /* Desktop */
xl: 1280px  /* Large desktop */
2xl: 1536px /* Extra large */
```

### Layout Adaptations

**Mobile (< 768px):**
- Single column layout
- Bottom navigation
- Fullscreen modals
- Swipe gestures

**Tablet (768px - 1024px):**
- Two column layout
- Side drawer navigation
- Modal dialogs

**Desktop (> 1024px):**
- Three column layout
- Persistent sidebar
- Hover interactions
- Keyboard shortcuts

---

## 7. ACCESSIBILITY (A11Y)

### WCAG 2.1 AA Compliance

- **Contrast ratios:** 4.5:1 minimum
- **Focus indicators:** Visible keyboard focus
- **ARIA labels:** Screen reader support
- **Alt text:** All images
- **Keyboard navigation:** Full support

### Inclusive Design

- **Font size:** Minimum 16px
- **Touch targets:** Minimum 44x44px
- **Color blindness:** Not relying on color alone
- **Captions:** Video content

---

## 8. PERFORMANCE OPTIMIZATIONS

### Frontend

- **Code splitting** - route-based
- **Lazy loading** - images & components
- **Image optimization** - Next.js Image
- **Caching** - SWR / React Query
- **Virtual scrolling** - long lists

### Media

- **Adaptive streaming** - HLS for video
- **CDN delivery** - CloudFront/Cloudflare
- **Image formats** - WebP with fallbacks
- **Thumbnail generation** - server-side

---

## 9. ONBOARDING FLOW

### New User Journey

```
1. Landing Page
   ↓
2. Sign Up (Email/Social)
   ↓
3. Profile Setup (Photo, Bio, Interests)
   ↓
4. Preferences (Gender, Age, Location)
   ↓
5. Tutorial (Interactive walkthrough)
   ↓
6. First Match/Stream Suggestion
   ↓
7. Dashboard
```

### Interactive Tutorial

- **Step 1:** "Swipe to discover people"
- **Step 2:** "Watch live streams"
- **Step 3:** "Send messages"
- **Step 4:** "Earn & spend tokens"

---

## 10. GAMIFICATION

### Engagement Mechanics

**Achievements:**
- 🏆 First match
- 🎥 First stream
- 💰 First tip received
- ⭐ 100 followers

**Levels:**
- Newbie (0-100 points)
- Regular (100-500)
- VIP (500-1000)
- Legend (1000+)

**Daily Rewards:**
- Login streak bonuses
- Free tokens for activity
- Boosted visibility

---

## 11. MONETIZATION UX

### Non-Intrusive Ads

- **Native ads** - blended in feed
- **Sponsored profiles** - clearly labeled
- **Banner ads** - bottom of screen (mobile)
- **Video ads** - skippable after 5s

### Premium Upsells

**Contextual prompts:**
- "Unlock private photos" → Premium
- "Send unlimited messages" → Premium
- "Boost your profile" → VIP

**Value proposition:**
- Clear benefits
- No dark patterns
- Easy cancellation

---

## 12. SAFETY & MODERATION UX

### User Controls

**Block/Report:**
- One-tap block
- Report with categories
- Undo option (5s grace period)

**Privacy Settings:**
- Who can message me
- Who can see my profile
- Location sharing (precise/city/off)
- Online status visibility

### Content Moderation

**AI Pre-screening:**
- NSFW detection
- Spam filtering
- Fake profile detection

**User Reporting:**
- Easy report button
- Quick response time
- Transparent outcomes

---

## 13. DARK MODE (Default)

### Theme Toggle

```jsx
<ThemeToggle>
  <option value="dark">Dark (default)</option>
  <option value="light">Light</option>
  <option value="auto">Auto</option>
</ThemeToggle>
```

**Dark Mode Colors:**
- Deep blacks (#0A0A0F)
- Subtle grays (#1A1A24)
- Vibrant accents (cyan, pink, purple)
- High contrast text

---

## 14. KLUCZOWE METRYKI UX

### Success Metrics

**Engagement:**
- Daily Active Users (DAU)
- Session duration
- Messages sent
- Streams watched

**Conversion:**
- Free → Premium (%)
- Token purchases
- Profile completion rate

**Retention:**
- Day 1, 7, 30 retention
- Churn rate
- Re-engagement rate

---

## 15. IMPLEMENTACJA PRIORYTETOWA

### Phase 1: MVP (Miesiąc 1-2)

✅ User authentication
✅ Profile creation
✅ Basic feed
✅ Messaging
✅ Live streaming (basic)

### Phase 2: Core Features (Miesiąc 3-4)

- Dating/Swipe
- Marketplace
- Wallet & payments
- Notifications

### Phase 3: Engagement (Miesiąc 5-6)

- Gamification
- Premium tiers
- Advanced search
- Analytics dashboard

### Phase 4: Scale (Miesiąc 7+)

- Mobile app (React Native)
- Advanced moderation
- Recommendation engine
- International expansion

---

## 16. TECH STACK RECOMMENDATIONS

### Frontend
- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS + shadcn/ui
- **Animations:** Framer Motion
- **State:** Zustand / React Query
- **Forms:** React Hook Form + Zod

### Real-time
- **Streaming:** WebRTC (LiveKit/Agora)
- **Chat:** Socket.io
- **Notifications:** WebSockets

### Backend
- **API:** Node.js/Express (existing)
- **Database:** PostgreSQL + Redis
- **Storage:** S3-compatible (images/video)
- **CDN:** CloudFront/Cloudflare

---

## PODSUMOWANIE

Aplikacja łączy 4 platformy w jednym ekosystemie:

1. **Social Network** - Feed, Stories, Profiles
2. **Dating** - Swipe, Match, Chat
3. **Live Streaming** - WebRTC, Tips, Private Shows
4. **Marketplace** - Ogłoszenia, Services, Reviews

**Kluczowe przewagi UX:**
- ✨ Seamless navigation między modułami
- 🎨 Spójna identyfikacja wizualna
- ⚡ Szybkie ładowanie i responsywność
- 🔒 Bezpieczeństwo i prywatność
- 💰 Przejrzysta ekonomia tokenów
- 📱 Mobile-first approach

**Next Steps:**
1. Implementacja komponentów UI (shadcn/ui)
2. Integracja z istniejącymi serwisami backend
3. Testy użyteczności (A/B testing)
4. Iteracja na podstawie feedbacku
