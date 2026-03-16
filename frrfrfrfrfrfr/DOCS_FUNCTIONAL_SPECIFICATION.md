# TECHNICZNA DOKUMENTACJA FUNKCJONALNA

## 1. STRUKTURA SYSTEMU (MICROSERVICES ARCHITECTURE)

| Moduł | Serwis Backendowy | Frontend Route | Technologia |
| :--- | :--- | :--- | :--- |
| User Management | `auth-service` | `/auth/*` | Node.js/Go, PostgreSQL |
| Profiles & Identity | `auth-service` | `/profile/*` | Node.js, PostgreSQL |
| Social Network | `social-service` | `/feed` | Node.js, Redis, Kafka |
| Dating & Discovery | `dating-service` | `/dating` | Node.js, PostgreSQL |
| Live Streaming | `streaming-service` | `/showup` | WebRTC, RTMP, Go |
| Messaging System | `messaging-service` | `/messages` | Express, WebSockets, Kafka |
| Marketplace | `classifieds-service` | `/zbiornik` | Node.js, PostgreSQL |
| Payment & Economy | `billing-service` | `/wallet` | Node.js, PostgreSQL |
| **Notification System** | `notification-service` | `/notifications` | WebSockets, Kafka |
| **Search & Discovery** | `search-service` | `/search` | Express, Elasticsearch (Mock) |

## 2. MATRYCA UPRAWNIEŃ (RBAC)

| Funkcjonalność | Gość | Użytkownik | Twórca | Moderator |
| :--- | :---: | :---: | :---: | :---: |
| Przeglądanie profili | TAK | TAK | TAK | TAK |
| Przeglądanie ogłoszeń | TAK | TAK | TAK | TAK |
| Wysyłanie wiadomości | NIE | TAK | TAK | TAK |
| Prowadzenie transmisji | NIE | NIE | TAK | TAK |
| Moderacja treści | NIE | NIE | NIE | TAK |
| Zakup tokenów | NIE | TAK | TAK | NIE |

## 3. SPECYFIKACJA MODUŁÓW

### 3.1 SYSTEM KONT (IDENTITY)

* **Rejestracja:** Pola: `email`, `password`, `gender`, `orientation`, `dob` (weryfikacja wieku 18+).
* **Logowanie:** OAuth2, JWT, 2FA (opcjonalnie).
* **Płcie:** Kobieta, Mężczyzna, Para, Trans.

### 3.2 SYSTEM PROFILI (MEDIA & DATA)

* **Storage:** S3-compatible (obrazy/wideo).
* **Atrybuty:** Nick, wiek, lokalizacja (Geo-coords), zainteresowania.
* **Media types:** Publiczne, Prywatne (za tokeny/subskrypcję).

### 3.3 LIVE STREAMING (REAL-TIME)

* **Protokół:** WebRTC (low latency) dla przeglądarki, RTMP dla enkoderów (OBS).
* **Funkcje:** Czat transmisji, Tips (napiwki), Goal bars (cele), Private Show (P2P/Room restricted).

### 3.4 MARKETPLACE (CLASSIFIEDS)

* **Kategorie:** Kobiety, Mężczyźni, Pary, Masaże.
* **Atrybuty ogłoszenia:** Cennik, Lokalizacja (Country/Region/City), Galeria, Kontakt.

### 3.5 EKONOMIA WIRTUALNA (BILLING)

* **Waluta:** Tokeny (płatność za usługi platformy).
* **Integracje:** Credit Card, BLIK, Crypto.
* **Mechanizm:** Wallet system, Transaction history.
*   **Waluta:** Tokeny (płatność za usługi platformy).
*   **Integracje:** Credit Card, BLIK, Crypto.
*   **Mechanizm:** Wallet system, Transaction history.

### 3.6 SYSTEM POWIADOMIEŃ & SZUKANIA

*   **Powiadomienia:** Real-time via WebSockets. Wyzwalane przez eventy Kafka z innych serwisów.
*   **Wyszukiwanie:** Scentralizowana wyszukiwarka dla profili, streamów i ogłoszeń.

## 4. STOS TECHNOLOGICZNY (STACK)

*   **Frontend:** Next.js (React), Tailwind CSS, Framer Motion (Aesthetics).
*   **Backend:** Node.js / Go (Microservices).
*   **Real-time:** WebSockets (Socket.io), Redis Pub/Sub.
*   **Event Bus:** Kafka (Inter-service communication).
*   **Database:** PostgreSQL (Primary), Redis (Cache/Session).
*   **Infrastructure:** Docker Compose, Nginx (Gateway).

## 5. ROZSZERZONA SPECYFIKACJA TECHNICZNA

### 5.1 SKALOWALNOŚĆ STREAMINGU (INFRASTRUKTURA)

*   **Ingest Layer:** RTMP (OBS/Enkodery) -> Media Server (Node-Media-Server / Nginx-RTMP).
*   **Protocol Conversion:** Transmuxing do HLS (playback masowy) oraz WebRTC (ultra-low latency dla interakcji).
*   **CDN Integration:** 
    *   **HLS Playback:** AWS CloudFront / Cloudflare Stream (Caching video segments).
    *   **Media Assets:** S3 + CDN (Origin Pull).
*   **Scalability:** Horyzontalne skalowanie workerów transkodujących w klastrze Kubernetes.

### 5.2 MODERACJA AI (MODERATION-SERVICE)

*   **Detection Targets:** Fake profile, Spam, Image duplicates (Perceptual Hashing), NSFW content.
*   **Tech Stack:** Python (FastAPI), TensorFlow/PyTorch lub integracja z Azure Content Safety.
*   **Flow:** Upload mediów -> Async analysis via RabbitMQ/Kafka -> Status update w bazie danych.

### 5.3 SYSTEM ANTY-BOT

*   **Weryfikacja:** Cloudflare Turnstile (Captcha), Device Fingerprinting (Browser/Device ID).
*   **Analiza:** Wykrywanie anomalii w zachowaniu (request frequency/patterns) na poziomie API Gateway.

### 5.4 MOBILE UI

*   **Platforma:** React Native (umożliwia współdzielenie logiki biznesowej z Next.js).
*   **UI/UX:** Spójność z wersją webową przy zachowaniu natywnych wzorców interakcji.
