# Gymflow — User Management App

A monorepo with a React web app and a React Native mobile app for managing gym users.

## Tech Stack

| Layer | Web | Mobile |
|---|---|---|
| Framework | React 19 + Vite | React Native (Expo SDK 54) |
| Navigation | React Router v7 | React Navigation v7 |
| Forms | React Hook Form + Zod | React Hook Form + Zod |
| Animation | Motion (Framer) | React Native Animated |
| Styling | Tailwind CSS (custom tokens) | StyleSheet + color constants |
| State | Context API | Context API |
| Dates | Luxon | Luxon |
| Language | TypeScript | TypeScript |

---

## Prerequisites

- Node.js 18+
- npm 9+
- For mobile: [Expo Go](https://expo.dev/go) on your phone **or** iOS/Android Simulator

---

## Install Dependencies

```bash
# From repo root — installs web + shared
npm install

# Mobile has its own node_modules (native packages need exact SDK versions)
cd apps/mobile && npm install
```

---

## Run Web App

```bash
# From repo root
npm run web
```

Opens at **http://localhost:5173**

### Web pages
| Route | Description |
|---|---|
| `/users` | Users table (desktop) / cards (mobile), with search and animated entrance |
| `/users/new` | Create user form |
| `/users/:id/edit` | Edit user form with Remove button |

### Web color tokens (`tailwind.config.js`)
Custom semantic tokens used across all components:
```
bg-primary / hover:bg-primary-dark
text-text-primary / text-text-secondary / text-text-muted
bg-surface / bg-background / bg-muted
border-border
text-error / bg-error-bg / border-error-border
```

---

## Run Mobile App

```bash
cd apps/mobile
npx expo start --clear
```

Then:
- **Phone** — scan the QR code with [Expo Go](https://expo.dev/go)
- **iOS Simulator** — press `i`
- **Android Emulator** — press `a`

### Mobile screens
| Screen | Description |
|---|---|
| `UsersListScreen` | Animated card list, FAB to create |
| `UserFormScreen` | Create / Edit form, native date picker, remove alert |

### Mobile color constants (`src/Resources/colors.ts`)
Named by actual color values, used in all `styles.ts` files:
```ts
COLOR_SKY_500    // #0ea5e9 — primary blue
COLOR_SLATE_900  // #0f172a — main text
COLOR_SLATE_400  // #94a3b8 — muted text
COLOR_RED_500    // #ef4444 — errors
COLOR_PURPLE_100 // #f3e8ff — Staff badge background
```

---

## Run Tests

```bash
cd apps/web && npx vitest run
```

3 unit tests for `UserForm`:
1. Shows validation errors on empty submit
2. Calls `onSubmit` with valid data
3. Shows "Remove User" button only in edit mode

---

## Form Validation (shared via Zod, `packages/shared`)

| Field | Rules |
|---|---|
| Full Name | string, min 3, max 50 chars, required |
| Role | `STAFF` or `MEMBER`, required |
| Date of Birth | ISO 8601 (`YYYY-MM-DD`), optional |
