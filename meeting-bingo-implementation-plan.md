# Meeting Bingo - Implementation Plan

## Context

Meeting Bingo is a browser-based bingo game that auto-detects corporate buzzwords via live audio transcription. The PRD, architecture doc, and UX research doc are already in the repo. This is a greenfield build — no existing app code. The architecture doc contains complete type definitions, component implementations, and project structure to follow.

**Stack:** Vite + React 18 + TypeScript + Tailwind CSS + Web Speech API + canvas-confetti
**Deployment:** Vercel (static site, free tier)
**Key constraint:** All client-side, no backend. Audio never leaves the device.

---

## Implementation Steps

### Step 1: Project Scaffolding
- `npm create vite@latest` with react-ts template in the repo root
- Install deps: `tailwindcss`, `postcss`, `autoprefixer`, `canvas-confetti`
- Configure Tailwind with custom animations (bounceIn, pulse-fast) from architecture doc
- Set up folder structure: `src/{components,hooks,lib,data,types,context}`
- Create `src/lib/utils.ts` with `cn()` helper (clsx + tailwind-merge)

### Step 2: Types & Data
- **`src/types/index.ts`** — `CategoryId`, `Category`, `BingoSquare`, `BingoCard`, `GameState`, `GameStatus`, `WinningLine`, `SpeechRecognitionState`, `Toast`
- **`src/data/categories.ts`** — 3 buzzword packs (Agile, Corporate, Tech) with 40+ words each

### Step 3: Core Game Logic (pure functions)
- **`src/lib/cardGenerator.ts`** — Fisher-Yates shuffle, `generateCard(categoryId)` → 5x5 grid with FREE center
- **`src/lib/bingoChecker.ts`** — `checkForBingo(card)` (rows, cols, diagonals), `countFilled()`, `getClosestToWin()`
- **`src/lib/wordDetector.ts`** — `detectWords()` with regex word-boundary matching, compound phrase support, alias map

### Step 4: Speech Recognition Hook
- **`src/hooks/useSpeechRecognition.ts`** — Wraps Web Speech API with feature detection, continuous mode, auto-restart on end, error handling, graceful fallback

### Step 5: UI Components — Screens
- **`src/components/LandingPage.tsx`** — Hero, "New Game" CTA, privacy message, "How It Works" steps
- **`src/components/CategorySelect.tsx`** — 3 category cards with icons, descriptions, sample words, select buttons
- **`src/components/GameBoard.tsx`** — Composes header (status + progress), BingoCard, TranscriptPanel, GameControls
- **`src/components/WinScreen.tsx`** — Confetti, winning card with highlighted line, stats, share/play again buttons

### Step 6: UI Components — Game Pieces
- **`src/components/BingoCard.tsx`** — 5x5 grid layout
- **`src/components/BingoSquare.tsx`** — Square with states: default, filled, auto-filled, free space, winning
- **`src/components/TranscriptPanel.tsx`** — Live transcript display + detected words badges
- **`src/components/GameControls.tsx`** — New Card button, Start/Stop Listening toggle

### Step 7: App Shell & State Management
- **`src/App.tsx`** — Screen-based routing (landing → category → game → win), game state via `useState`
- Wire speech recognition → word detection → auto-fill → bingo check → win screen flow
- Add localStorage persistence via `useLocalStorage` hook

### Step 8: Share Functionality
- **`src/lib/shareUtils.ts`** — Generate text summary, clipboard copy, Web Share API on mobile

### Step 9: Polish
- Responsive tweaks for mobile
- Toast notifications for detected words
- "Almost BINGO" indicator (1 square away)
- Dark/light color system from PRD

### Step 10: Deploy
- Deploy to Vercel as static site (zero config for Vite)

---

## Key Files

| File | Purpose |
|------|---------|
| `src/types/index.ts` | All TypeScript interfaces |
| `src/data/categories.ts` | Buzzword packs |
| `src/lib/cardGenerator.ts` | Card randomization |
| `src/lib/bingoChecker.ts` | Win detection |
| `src/lib/wordDetector.ts` | Speech → word matching |
| `src/hooks/useSpeechRecognition.ts` | Web Speech API wrapper |
| `src/App.tsx` | Root component, screen routing, game state |
| `src/components/GameBoard.tsx` | Main game screen |

---

## Linear Issues Mapping

| Issue | Step |
|-------|------|
| SUN-5: Project setup | Step 1 |
| SUN-6: TypeScript types | Step 2 |
| SUN-7: Buzzword category data | Step 2 |
| SUN-8: Landing Page | Step 5 |
| SUN-9: Category Selection screen | Step 5 |
| SUN-10: Card generation logic | Step 3 |
| SUN-11: BingoCard & BingoSquare UI | Step 6 |
| SUN-12: GameBoard screen | Step 5 |
| SUN-13: BINGO detection logic | Step 3 |
| SUN-14: Web Speech API integration | Step 4 |
| SUN-15: Buzzword detection & auto-fill | Step 3, 7 |
| SUN-16: Win Screen & celebration | Step 5 |
| SUN-17: Share functionality | Step 8 |

---

## Verification

1. `npm run dev` — app starts, landing page renders
2. Click "New Game" → pick category → card renders with 24 words + FREE center
3. Click squares manually → they toggle filled state
4. Fill a row/col/diagonal → BINGO detected, win screen with confetti
5. Test speech: enable mic, speak buzzwords → squares auto-fill, transcript shows
6. Share button → copies result to clipboard
7. Mobile: responsive layout, native share sheet
8. `npm run build` — clean build, no TS errors
