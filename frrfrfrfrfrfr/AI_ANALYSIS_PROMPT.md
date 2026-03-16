# PROMPT ANALITYCZNY DLA AI - AUDYT PROJEKTU HEXXXO HUB

## Kontekst projektu

Przeanalizuj projekt platformy **HEXXXO HUB** - to kompleksowy system mikroserwisów dla platformy dla dorosłych. Projekt składa się z wielu komponentów.

### Architektura mikroserwisów (backend)

- **api-gateway** (port 4000) - brama API z WAF, rate limiting, proxy do mikroserwisów
- **auth-service** (port 4010) - autentykacja, zarządzanie użytkownikami
- **billing-service** (port 4020) - system płatności, portfel, tokeny
- **classifieds-service** (port 4030) - ogłoszenia (zbiornik/eskort)
- **dating-service** (port 4040) - randki, swipe mechanizm
- **messaging-service** (port 4050) - wiadomości, chat
- **moderation-service** (port 4060) - moderacja treści AI
- **notification-service** (port 4070) - powiadomienia real-time
- **search-service** (port 4080) - wyszukiwarka
- **social-service** (port 4090) - social feed
- **streaming-service** (port 4100) - live streaming (WebRTC/RTMP)

### Frontend

- **Next.js 14** (App Router) z TypeScript
- **Tailwind CSS** dla stylowania
- **Framer Motion** dla animacji
- **Supabase** jako baza danych i auth

### Dokumentacja

Zobacz plik `DOCS_FUNCTIONAL_SPECIFICATION.md` dla pełnej specyfikacji funkcjonalnej.

---

## Twoje zadanie

Przeanalizuj **CAŁY projekt** i wykonaj szczegółowy audyt, odpowiadając na poniższe pytania.

### 1. STAN IMPLEMENTACJI SERWISÓW

Dla każdego mikroserwisu sprawdź:

- Czy serwis ma zaimplementowane endpointy API zgodnie ze specyfikacją?
- Jakie endpointy są zaimplementowane, a jakie brakują?
- Czy logika biznesowa jest kompletna czy tylko szkielet?

Sprawdź katalogi:

- `apps/api-gateway/src/server.ts`
- `apps/auth-service/src/server.ts`
- `apps/billing-service/src/server.ts`
- `apps/classifieds-service/src/server.ts`
- `apps/dating-service/src/server.ts`
- `apps/messaging-service/src/server.ts`
- `apps/moderation-service/src/server.ts`
- `apps/notification-service/src/server.ts`
- `apps/search-service/src/server.ts`
- `apps/social-service/src/server.ts`
- `apps/streaming-service/src/server.ts`

### 2. STAN IMPLEMENTACJI FRONTENDU

Sprawdź wszystkie routingi w `apps/frontend/app/`:

- `/` - strona główna
- `/login` - logowanie
- `/logout` - wylogowanie
- `/profile` - profil użytkownika
- `/profile/edit` - edycja profilu
- `/profile/manage` - zarządzanie profilem
- `/dating` - randki
- `/showup` - transmisje live
- `/showup/[id]` - konkretny stream
- `/messages` - wiadomości
- `/notifications` - powiadomienia
- `/search` - wyszukiwarka
- `/eskort` - ogłoszenia
- `/eskort/[id]` - szczegóły ogłoszenia
- `/zbiornik` - marketplace
- `/gallery` - galeria
- `/shop` - sklep
- `/shop/[id]` - produkt
- `/wallet` - portfel
- `/settings` - ustawienia
- `/admin` - panel admina
- `/verification` - weryfikacja
- `/support` - wsparcie
- `/ranking` - ranking
- `/darkroom` - strefa dla dorosłych
- `/journal` - dziennik/blog
- `/models` - modelki
- `/models/[id]` - profil modelki

Dla każdej strony sprawdź:

- Czy strona ma implementację (nie tylko pusty plik)?
- Jakie komponenty są używane?
- Czy są zaimplementowane wszystkie funkcjonalności widoczne w specyfikacji?
- Czy są mocki danych czy pełna integracja z API?

### 3. BRAKUJĄCE FUNKCJONALNOŚCI

Na podstawie specyfikacji funkcjonalnej zidentyfikuj:

#### System kont

- [ ] Rejestracja z walidacją wieku 18+
- [ ] Logowanie OAuth2/JWT
- [ ] 2FA opcjonalne
- [ ] Zarządzanie płciami (Kobieta, Mężczyzna, Para, Trans)

#### System profili

- [ ] Upload mediów do S3
- [ ] Atrybuty: nick, wiek, lokalizacja, zainteresowania
- [ ] Typy mediów: publiczne, prywatne (za tokeny)

#### Live Streaming

- [ ] WebRTC dla przeglądarki
- [ ] RTMP dla OBS/enkoderów
- [ ] Czat transmisji
- [ ] Tips (napiwki)
- [ ] Goal bars (cele)
- [ ] Private Show

#### Marketplace

- [ ] Kategorie: Kobiety, Mężczyźni, Pary, Masaże
- [ ] Atrybuty ogłoszenia: cennik, lokalizacja, galeria, kontakt

#### Ekonomia

- [ ] Wallet system
- [ ] Credit Card, BLIK, Crypto
- [ ] Transaction history
- [ ] Zakup tokenów

#### System powiadomień

- [ ] Real-time WebSockets
- [ ] Integracja z Kafka

#### Wyszukiwanie

- [ ] Scentralizowana wyszukiwarka profili
- [ ] Wyszukiwarka streamów
- [ ] Wyszukiwarka ogłoszeń

#### Moderacja AI

- [ ] Wykrywanie fake profiles
- [ ] Spam detection
- [ ] Image duplicates (Perceptual Hashing)
- [ ] NSFW content detection
- [ ] Integracja z Azure Content Safety (opcjonalnie)

#### System anty-bot

- [ ] Cloudflare Turnstile
- [ ] Device Fingerprinting
- [ ] Analiza anomalii zachowań

### 4. ZALEŻNOŚCI I INTEGRACJE

Sprawdź pliki:

- `package.json` (główny i w każdym serwisie)
- `docker-compose.yml`
- Pliki konfiguracyjne środowisk `.env`

Zidentyfikuj:

- Jakie pakiety są zainstalowane?
- Czy wersje są kompatybilne?
- Jakie integracje zewnętrzne są skonfigurowane (Supabase, S3, Kafka, Redis)?

### 5. KOMPLETNOŚĆ KODU

Sprawdź foldery:

- `apps/frontend/components/` - czy wszystkie komponenty UI są zaimplementowane
- `apps/frontend/lib/` - czy są wszystkie helpery i API clienty
- `apps/frontend/hooks/` - czy są potrzebne custom hooks
- `apps/frontend/public/` - czy są wszystkie zasoby

### 6. PROBLEMY I BŁĘDY

Sprawdź czy:

- Kod się kompiluje bez błędów
- TypeScript nie zgłasza błędów typów
- Czy są TODO/FIXME w kodzie
- Czy są placeholder'y i mocki które trzeba zastąpić prawdziwą implementacją
- Czy API routes w frontendzie są połączone z backendem

---

## Format odpowiedzi

Odpowiedź powinna być w formie **raportu audytowego** z następującą strukturą:

```text
# AUDYT PROJEKTU HEXXXO HUB

## 1. PODSUMOWANIE
- Procent ukończenia projektu
- Liczba zaimplementowanych serwisów/stron
- Kluczowe brakujące elementy

## 2. STAN MIKROSERWISÓW
### auth-service
- Status: ✅/Z🟠/❌
- Endpointy: [lista]
- Brakujące: [lista]
...

## 3. STAN FRONTENDU
### /showup
- Status: ✅/Z🟠/❌
- Funkcjonalności: [lista]
- Brakujące: [lista]
...

## 4. BRAKUJĄCE FUNKCJONALNOŚCI (wg specyfikacji)
- [ ] [funkcja] - gdzie brakuje / priorytet

## 5. PROBLEMY I REKOMENDACJE
- [problem] - [rozwiązanie]
...

## 6. PRIORYTETY IMPLEMENTACJI
1. [najważniejsze]
2. [ważne]
3. [opcjonalne]
```

---

## Wskazówki

1. **Zacznij od analizy plików serwerów** - sprawdź każdy `server.ts` w katalogach serwisów
2. **Przeanalizuj frontend** - przejrzyj pliki `.tsx` w katalogach stron
3. **Porównaj ze specyfikacją** - każda funkcjonalność z `DOCS_FUNCTIONAL_SPECIFICATION.md` powinna być odwzorowana
4. **Zidentyfikuj luki** - notuj co jest zaimplementowane a czego brakuje
5. **Bądź szczegółowy** - podawaj konkretne pliki i linie kodu gdzie coś jest/brakuje

**Legenda statusów:**

- ✅ Zaimplementowane (complete)
- 🟠 Częściowo zaimplementowane (partial)
- ❌ Nie zaimplementowane (missing)
