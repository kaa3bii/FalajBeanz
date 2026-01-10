# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

```bash
npm start          # Start the development server
npm run android    # Run on Android
npm run ios        # Run on iOS
npm run web        # Run on Web
```

## What Falaj Is

Falaj is a water delivery app for Oman with a strong donation flow:
- Users can order water normally
- Users can donate water (primary focus: mosques), and optionally donate to people/places
- The app should feel premium and modern, borrowing strong UI/UX patterns (similar smoothness to Beanz) while keeping Falaj's identity (water, trust, simplicity, local context)

## Product Goals

- Simple, fast ordering + tracking
- Donation feels inspiring and frictionless (mosques first-class)
- Arabic-first UX (RTL)
- Clean and consistent UI using Falaj brand colors

## Brand + UI Rules

### Falaj Colors (use consistently)
- Cream (background): `#FFFBDE`
- Mint (soft accent): `#90D1CA`
- Teal (primary): `#129990`
- Deep Teal (dark/headers): `#096B68`

Import from `@/theme` for Colors, Spacing, Radius, Typography tokens.

### UI Direction
- Modern "glassy/liquid" feel where appropriate (subtle, not distracting)
- Buttons/tabs: clear active states (raised / pressed / ripple / subtle lift)
- Donation CTA should stand out but still match Falaj palette

### Accessibility
- Maintain readable contrast for Arabic text
- Tap targets >= 44px
- Never rely on color alone for meaning

## Tech Stack

- React Native + Expo (SDK 54)
- TypeScript (strict mode)
- Targets: iOS, Android, and Web - all UI must work on all three
- Navigation: Expo Router (file-based routing)
- State: keep simple; prefer React Query (server state) + lightweight store if needed
- Forms: react-hook-form if already used; otherwise keep minimal and consistent
- Icons: lucide-react-native
- Effects: expo-blur BlurView for glassmorphism

## Cross-Platform Rules (iOS / Android / Web)

- Avoid platform-specific UI unless necessary; prefer shared components
- Web: ensure responsive layouts (phone-width up to desktop), hover states only where appropriate, keyboard navigation for forms
- Don't rely on `SafeAreaView` behavior alone—verify headers/footers on all platforms

## App Structure

- `app/` — screens/routes (Expo Router file-based)
  - `app/_layout.tsx` — Root layout with theme provider and RTL config
  - `app/(tabs)/` — Tab navigation (Home, Rewards, Wallet, Donate, Profile)
  - `app/supplier/[id].tsx` — Dynamic supplier details
- `components/` — shared components
  - `components/ui/*` — reusable UI atoms (Button, Card, Input, Chip, Sheet, Modal)
  - `components/features/*` — feature-level components (DonationCard, MosquePicker, etc.)
- `data/` — mock data with TypeScript interfaces
- `theme/` — colors, spacing, typography, radius tokens
- `hooks/` — reusable hooks
- `utils/` — helpers (formatting, validation)
- `types/` — shared TS types

## Core Features

### Donation (must feel first-class)
- Donation targets: Mosques (primary), People (optional), Places/other (optional)
- Donation flow should be shorter than ordering flow if possible
- Save favorite mosques + recent donations
- Always show impact copy (e.g., "You're providing water for worshippers today.") without being cheesy

### Addresses (Oman)
Support structured address selection:
- Governorate (المحافظة)
- Wilayah (الولاية)
- Optional: neighborhood (الحي/الحارة)
- House/flat number (رقم البيت/الشقة)
- Street
- Additional details
- RTL friendly inputs and pickers

### Arabic / English (i18n)
- Arabic is the default
- All user-facing strings should be centralized (no hardcoded strings in components)
- RTL layout forced via `I18nManager.forceRTL(true)` in root layout

## Code Style Rules

- TypeScript: don't use `any` unless no better option (explain why)
- Prefer composition over duplication (extract small reusable components)
- Naming: Components `PascalCase`, functions/vars `camelCase`, files match project convention
- Components use StyleSheet from react-native

## Workflow Rules

When implementing changes:
1. Start with a quick plan (bullets) and keep changes small
2. Make minimal, clean diffs (avoid refactors unless requested)
3. After each small chunk, ensure the app still runs (no broken navigation / RTL)

If unclear, prefer:
- Reading existing patterns in the codebase and copying the style
- Implementing the smallest safe version first
- Leaving TODOs only if absolutely necessary (clearly labeled)

## Performance Rules

- Avoid heavy re-renders on home screen
- Lazy-load big lists and use `FlashList` if already in use
- Keep images optimized and cached

## Git Conventions

Small commits with clear messages:
- `feat(donation): add mosque picker`
- `fix(ui): remove white gaps on chips`
- `refactor(ui): extract themed input`

## Data & Security

- Never commit secrets
- Put keys in `.env` / `app.config` with safe fallbacks
- Never log tokens, phone numbers, or user addresses

## "Beanz-style, Falaj-identity" Rule

- Copy the UX smoothness (layout rhythm, spacing, card hierarchy, motion hints)
- Do NOT copy branding (colors, icons, tone)
- Every screen should feel like "water + trust + clean Omani product"

## When Unsure

Default to: Clean UI, Minimal steps, Arabic-first, Falaj colors, Small safe changes.
