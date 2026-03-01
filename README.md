# translated.io

A sleek, responsive translator web app built with React a
nd Vite. Features a dark glassmorphism UI with a cosmic space aesthetic, real-time translation via the MyMemory API, and support for 60+ languages via a searchable dropdown.

![translated.io preview](src/assets/hero_img-sm.jpg)

---
## Live Demo

[**Translator App**](https://easy-translator-app.vercel.app) — try it now on Vercel

---
## ✨ Features

- **Real-time translation** — debounced API calls (400ms) trigger automatically as you type
- **60+ languages** — searchable dropdown with flag emojis, language names, and ISO codes
- **Pinned quick-tabs** — Detect Language / English / French always one click away
- **Swap languages** — flip both language selection and text content in one click
- **Text-to-Speech** — uses the Web Speech API with the correct locale per language
- **Copy to clipboard** — with animated checkmark feedback
- **Character counter** — 500-character limit with a colour warning near the limit
- **Skeleton loader** — smooth loading state while awaiting the API
- **Fully responsive** — optimised layouts for mobile (640px), tablet (1024px), and desktop (1280px)

---

## 🖥️ Screenshots

| Mobile | Tablet | Desktop |
|--------|--------|---------|
| 640px stacked layout | 1024px wider cards | 1280px side-by-side |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm v9 or higher

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/calara045-oss/translator-app.git
cd translated-app

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build       # outputs to /dist
npm run preview     # preview the production build locally
```
---

## 🌐 Translation API

This project uses the free [MyMemory Translation API](https://mymemory.translated.net/) — no API key required.

**Endpoint**
```
GET https://api.mymemory.translated.net/get?q={text}&langpair={from}|{to}
```

**Rate limits** — the free tier allows ~5,000 words/day per IP. For production use, you can [register for a free API key](https://mymemory.translated.net/doc/keygen.php) to increase your quota.

---

## 🌍 Supported Languages

60+ languages available via the dropdown, including:

| Code | Language    | Code | Language    | Code | Language   |
|------|-------------|------|-------------|------|------------|
| `en` | English     | `zh` | Chinese     | `ar` | Arabic     |
| `fr` | French      | `ja` | Japanese    | `hi` | Hindi      |
| `es` | Spanish     | `ko` | Korean      | `tr` | Turkish    |
| `de` | German      | `ru` | Russian     | `pl` | Polish     |
| `it` | Italian     | `pt` | Portuguese  | `nl` | Dutch      |
| `uk` | Ukrainian   | `vi` | Vietnamese  | `th` | Thai       |
| `he` | Hebrew      | `fa` | Persian     | `sw` | Swahili    |

…and many more. Search by name or ISO code in the dropdown.

---

## 🏗️ Architecture

### Components

| Component | Description |
|-----------|-------------|
| `App` | Root component — manages all shared state |
| `InputCard` | Source text card with language tabs and translate button |
| `OutputCard` | Translated output card with swap button |
| `LanguageDropdown` | Pinned tabs + searchable "More" dropdown |
| `CopyBtn` | Clipboard copy with checkmark feedback |
| `SpeakBtn` | Text-to-speech trigger |
| `Skeleton` | Shimmer loading placeholder |

### Key Hooks & Utilities

| File | Purpose |
|------|---------|
| `useDebounce.js` | Delays API calls until the user pauses typing |
| `translateService.js` | Wraps the MyMemory fetch with abort signal support |

### State Flow

```
inputText → useDebounce(400ms) → doTranslate() → MyMemory API → outputText
                                       ↑
                              fromLang / toLang
```

AbortController cancels any in-flight request when a new translation is triggered, preventing stale responses from overwriting newer results.

---

## 🎨 Design

- **Theme** — dark glassmorphism with `backdrop-filter: blur(28px)` and `rgba` overlays
- **Background** — real space/planet photography rendered via a responsive `<picture>` element
- **Typography** — [Syne](https://fonts.google.com/specimen/Syne) for headings · [DM Sans](https://fonts.google.com/specimen/DM+Sans) for UI
- **Colours** — deep navy base · purple/blue gradient accents · `#4f6df5` translate button
- **Animations** — `fadeSlideIn` on new translations · `shimmer` skeleton loader · chevron rotation on dropdown open

---

## 🛠️ Tech Stack

| Tool | Version |
|------|---------|
| [React](https://react.dev/) | 18 |
| [Vite](https://vitejs.dev/) | 5 |
| [MyMemory API](https://mymemory.translated.net/) | Free tier |
| Web Speech API | Native browser |
| CSS Modules / Plain CSS | — |

No UI library dependencies — all components are hand-crafted.

---

## 📄 License

MIT — free to use, modify, and distribute.

---

## 🙏 Acknowledgements

- [MyMemory](https://mymemory.translated.net/) for the free translation API
- Space background photography used for the hero image
- [Google Fonts](https://fonts.google.com/) for Syne and DM Sans
