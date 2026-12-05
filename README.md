<div align="center">

# 🌴 RukLK

### Trusted tree experts, right at your gate.

**RukLK** is a bilingual (English / සිංහල) mobile marketplace that connects Sri Lankan households and estate owners with local **tree cutters**, **coconut harvesters** and **coconut sellers** — find a pro nearby, then call or WhatsApp them in one tap.

<br />

[![Expo](https://img.shields.io/badge/Expo-SDK_58-000020?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React_Native-0.88-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactnative.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Firebase](https://img.shields.io/badge/Firebase-Auth_%2B_Firestore-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com)
[![Supabase](https://img.shields.io/badge/Supabase-Storage-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com)
[![NativeWind](https://img.shields.io/badge/NativeWind-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://www.nativewind.dev)

<br />

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/01-home-en.png" width="200" alt="Home screen in English" /><br /><sub><b>Home · English</b></sub></td>
    <td align="center"><img src="docs/screenshots/02-home-si.png" width="200" alt="Home screen in Sinhala" /><br /><sub><b>Home · සිංහල</b></sub></td>
    <td align="center"><img src="docs/screenshots/03-providers.png" width="200" alt="Provider list" /><br /><sub><b>Providers</b></sub></td>
    <td align="center"><img src="docs/screenshots/04-explore-search.png" width="200" alt="Explore and search" /><br /><sub><b>Explore &amp; search</b></sub></td>
  </tr>
</table>

</div>

---

## Table of contents

- [Why RukLK?](#why-ruklk)
- [Features](#features)
- [🌐 Multi-language support](#-multi-language-support)
- [Screenshots](#screenshots)
- [Tech stack](#tech-stack)
- [How it works](#how-it-works)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)

## Why RukLK?

Finding someone reliable to take down a dangerous tree or climb a coconut palm usually means asking around the neighbourhood. RukLK puts those local professionals in one place: browse by service, search by town, and contact them directly — in the language you're most comfortable with.

## Features

- 🌳 **Three service categories** — Tree Cutting, Coconut Harvesting and a Coconut Marketplace for buying fresh coconuts.
- 🔎 **Explore & search** — type a town (e.g. *Panadura*) and filter results by category with quick chips.
- 📞 **One-tap contact** — call a provider directly, or open WhatsApp with a pre-filled message.
- 🆕 **New providers feed** — the home screen highlights the latest providers who joined.
- 🧑‍🌾 **Become a provider** — any user can switch on provider mode, pick a service category, add their address and upload a service photo.
- 👤 **Profile settings** — manage your name, email, phone and WhatsApp number, plus logout.
- 🌐 **English ⇄ සිංහල** — switch the whole app's language instantly from the header.
- 🔐 **Email & password auth** with friendly, translated error messages.
- 🌗 **Polished native feel** — animated landing screen, floating glass tab bar, smooth transitions, and toast feedback.

## 🌐 Multi-language support

RukLK ships in **English** and **Sinhala (සිංහල)**, and you can change language at any time with the **EN | සිං** toggle in the app header — no restart needed. Greetings, banners, categories, buttons, form labels and the navigation bar all switch together.

| | English | සිංහල |
|---|---|---|
| Greeting | Good Evening, | සුබ සන්ධ්‍යාවක්, |
| Banner | Trusted tree experts, right at your gate | විශ්වාසවන්ත රුක් සේවා, ඔබේ දොරටුවටම |
| Categories | Tree Cutting · Coconut Harvesting · Coconut Marketplace | ගස් කැපීම · පොල් කැඩීම · පොල් වෙළඳපොල |
| Tabs | Home · Explore · Profile | මුල් පිටුව · සේවා · පැතිකඩ |

See the **Home · English** and **Home · සිංහල** screenshots above for a side-by-side comparison.

**Adding or editing text** is straightforward — every string lives in one place:

```ts
// src/constants/translation.ts
export const translation = {
  en: { home: "Home", explore: "Explore", /* … */ },
  "සිං": { /* … same keys in Sinhala … */ },
};
```

```tsx
// in any component
const { t, lang } = useTranslation();
<Text>{t.newProviders}</Text>
```

A `LangContext` holds the active language and the header toggle updates it, so every screen using `useTranslation()` re-renders automatically. Want another language? Add a new key to `translation`, extend the `Language` type in `src/context/LangContext.tsx`, and add a button to the toggle.

## Screenshots

<div align="center">
<table>
  <tr>
    <td align="center"><img src="docs/screenshots/05-profile.png" width="220" alt="Profile settings" /><br /><sub><b>Profile settings</b></sub></td>
    <td align="center"><img src="docs/screenshots/06-profile-actions.png" width="220" alt="Profile actions" /><br /><sub><b>Save &amp; logout</b></sub></td>
    <td align="center"><img src="docs/screenshots/07-become-provider.png" width="220" alt="Become a service provider" /><br /><sub><b>Become a provider (සිංහල)</b></sub></td>
  </tr>
</table>
</div>

## Tech stack

| Layer | Technology |
|---|---|
| Framework | [Expo](https://expo.dev) SDK 58 · React Native 0.88 · React 19 (React Compiler enabled) |
| Language | TypeScript |
| Navigation | [Expo Router](https://docs.expo.dev/router/introduction) — file-based routing with typed routes |
| Styling | [NativeWind](https://www.nativewind.dev) (Tailwind CSS for React Native) |
| Animation & UI | Reanimated · expo-linear-gradient · expo-blur · expo-glass-effect · lucide / Ionicons |
| Auth & database | Firebase Authentication + Cloud Firestore |
| Image storage | Supabase Storage |
| Feedback | react-native-toast-message |

## How it works

```mermaid
flowchart LR
    A[📱 RukLK app<br/>Expo Router] -->|sign up / sign in| B[Firebase Auth]
    A -->|users & providers| C[(Cloud Firestore)]
    A -->|service photos| D[Supabase Storage]
    C -->|newest providers · search by town · filter by category| A
    A -->|tel: / wa.me| E[📞 Phone · WhatsApp]
```

- Every account is a document in the `users` collection. Switching on **Become a service provider** updates that document with a role, service category, address and photo URL.
- Service photos are uploaded to the public `ruklk-images` Supabase bucket, and the resulting URL is stored on the user document.
- Home shows the five newest providers; Explore queries providers and filters them by location and category.

## Getting started

### Prerequisites

- Node.js (current LTS) and npm
- The [Expo Go](https://expo.dev/go) app, an Android emulator or the iOS simulator
- A free [Firebase](https://firebase.google.com) project (Authentication + Firestore)
- A free [Supabase](https://supabase.com) project with a public storage bucket named `ruklk-images`

### 1. Clone & install

```bash
git clone https://github.com/RayanKavishka/RukLK.git
cd RukLK
npm install
```

### 2. Configure environment variables

Copy the example file and fill in your own keys:

```bash
cp .env.example .env
```

| Variable | Description |
|---|---|
| `EXPO_PUBLIC_FIREBASE_API_KEY` | Firebase web API key |
| `EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN` | Firebase auth domain |
| `EXPO_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `EXPO_PUBLIC_SUPABASE_KEY` | Supabase anon (public) key |

Then open `src/config/firebase.ts` and replace the remaining Firebase settings (`projectId`, `storageBucket`, `appId`, …) with those from your own Firebase project.

> **Firestore index:** the "New providers" query orders by `createdAt` while filtering on `role`, so Firestore will ask you to create a composite index the first time it runs. Follow the link printed in the console.

### 3. Run the app

```bash
npx expo start
```

Press **`a`** for Android, **`i`** for iOS, **`w`** for web, or scan the QR code with Expo Go.

| Script | What it does |
|---|---|
| `npm start` | Start the Expo dev server |
| `npm run android` / `npm run ios` / `npm run web` | Start on a specific platform |
| `npm run lint` | Lint the project |

## Project structure

```text
RukLK/
├── src/
│   ├── app/                    # Expo Router screens
│   │   ├── landing.tsx         #   animated welcome screen
│   │   ├── (auth)/             #   login · register
│   │   └── (dashbaord)/        #   tabs: home · explore · profile
│   │       └── home/(filter)/  #   cutting · harvesting · selling
│   ├── components/             # AppHeader, ProviderCard, Screen, LoadingOverlay …
│   ├── constants/translation.ts# English + Sinhala strings
│   ├── context/                # Auth, Language and Loader providers
│   ├── hooks/                  # useAuth, useLang, useTranslation, useLoader …
│   ├── services/               # auth · user · category (Firestore queries)
│   ├── config/                 # firebase.ts · supabase.ts
│   └── utils/                  # image upload, toasts, Firebase error messages
├── assets/                     # icons, splash, tab icons
└── docs/screenshots/           # images used in this README
```

## Contributing

Ideas and pull requests are welcome.

1. Fork the repo and create a branch: `git checkout -b feature/my-idea`
2. Commit your changes and push the branch
3. Open a pull request describing what you changed and why

## License

Released under the [MIT License](LICENSE).

<div align="center">
<br />

Made with 🥥 in Sri Lanka by [Rayan Kavishka](https://github.com/RayanKavishka)

</div>
