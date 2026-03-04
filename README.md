# Genius 7606 — React App

> **Smart Facts. Fast Knowledge.** — YouTube channel website built with React 18 + Vite + Tailwind CSS.

---

## 🗂️ Project Structure

```
genius7606-react/
├── index.html                        # Vite HTML entry point
├── vite.config.js                    # Vite + path aliases
├── tailwind.config.js                # Brand design tokens
├── postcss.config.js
├── netlify.toml                      # Build + functions + redirects
├── package.json
│
├── public/
│   └── favicon.svg
│
├── netlify/
│   └── functions/
│       └── youtube.js                # Serverless proxy (hides API key)
│
└── src/
    ├── main.jsx                      # React 18 entry point
    ├── App.jsx                       # Root layout
    │
    ├── pages/
    │   └── Home.jsx                  # Page composer (lazy loads sections)
    │
    ├── components/
    │   ├── Navbar/
    │   │   └── Navbar.jsx
    │   ├── Hero/
    │   │   └── Hero.jsx
    │   ├── Videos/
    │   │   ├── VideoGrid.jsx
    │   │   └── VideoCard.jsx
    │   ├── Categories/
    │   │   └── Categories.jsx
    │   ├── Fact/
    │   │   └── FactOfDay.jsx
    │   ├── About/
    │   │   └── About.jsx
    │   ├── Newsletter/
    │   │   └── Newsletter.jsx
    │   ├── Contact/
    │   │   └── ContactForm.jsx
    │   ├── Footer/
    │   │   └── Footer.jsx
    │   └── ui/
    │       ├── RevealOnScroll.jsx    # Framer Motion scroll reveal
    │       ├── SkeletonCard.jsx      # Video loading placeholder
    │       └── SectionLabel.jsx
    │
    ├── hooks/
    │   ├── useYouTubeData.js         # Fetches + caches YouTube data
    │   ├── useNavbar.js              # Scroll-aware navbar state
    │   └── useInView.js              # IntersectionObserver hook
    │
    ├── services/
    │   └── youtubeService.js         # API calls + formatters
    │
    ├── assets/
    │   └── images/
    │       └── profile.jpg
    │
    └── styles/
        └── globals.css               # Tailwind + global overrides
```

---

## 🚀 Getting Started (Local Development)

### Prerequisites
- Node.js 18+
- npm 9+

### 1. Install dependencies
```bash
npm install
```

### 2. Start the dev server
```bash
npm run dev
```
Opens at **http://localhost:5173**

> **Note:** Without a Netlify CLI running locally, the `/api/youtube` endpoint
> won't resolve in dev mode (it's a Netlify Function). The app gracefully falls
> back to placeholder video cards. To test with real data locally, use Netlify CLI:

### 3. (Optional) Run with Netlify CLI for full local function support
```bash
npm install -g netlify-cli
YOUTUBE_API_KEY=your_key_here netlify dev
```
Opens at **http://localhost:8888** with the serverless function active.

---

## 🏗️ Build for Production

```bash
npm run build
```

Output goes to `dist/`. Preview locally:
```bash
npm run preview
```

---

## ☁️ Deploy to Netlify

### Option A — Drag & Drop (quickest)
1. Run `npm run build`
2. Drag the `dist/` folder onto [app.netlify.com](https://app.netlify.com)

### Option B — Git deploy (recommended)
1. Push this repo to GitHub
2. In Netlify: **New site → Import from Git → select your repo**
3. Build settings are auto-detected from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Functions directory: `netlify/functions`

### Required environment variable
In Netlify Dashboard → **Site configuration → Environment variables**:

| Key               | Value                    |
|-------------------|--------------------------|
| `YOUTUBE_API_KEY` | Your YouTube Data API v3 key |

### Enable contact form emails
Netlify Dashboard → **Forms** → select `contact` → **Form notifications** → add email: `mdsahil76067@gmail.com`

---

## 🔑 YouTube API Key Setup

1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Create a project → Enable **YouTube Data API v3**
3. Create an **API Key**
4. Add it as `YOUTUBE_API_KEY` in Netlify environment variables
5. The key **never reaches the browser** — it lives only in `netlify/functions/youtube.js`

---

## ⚡ Performance Features

| Feature | Implementation |
|---------|---------------|
| Code splitting | `React.lazy()` + `Suspense` for below-fold sections |
| Vendor chunks | Vite `manualChunks` splits React and Framer Motion |
| Lazy images | `loading="lazy"` + `decoding="async"` on all thumbnails |
| Data caching | 5-minute in-memory cache in `youtubeService.js` |
| Animations | Framer Motion with `once: true` — plays only on entry |
| Scroll reveal | Custom `useInView` hook with `IntersectionObserver` |

---

## ♿ Accessibility

- Semantic HTML throughout (`header`, `main`, `section`, `nav`, `footer`, `article`)
- All interactive elements have `aria-label` or visible labels
- `aria-current="page"` on active nav links
- `aria-busy` on video grid during loading
- `role="list"` / `role="listitem"` on card grids
- Skip-to-content link for keyboard users
- `:focus-visible` ring on all focusable elements
- `sr-only` labels on icon-only buttons

---

## 🧪 Tech Stack

| Layer | Tool |
|-------|------|
| Framework | React 18 |
| Build tool | Vite 5 |
| Styling | Tailwind CSS 3 |
| Animations | Framer Motion 11 |
| Deployment | Netlify |
| Serverless | Netlify Functions (Node.js) |
| API | YouTube Data API v3 (proxied) |
