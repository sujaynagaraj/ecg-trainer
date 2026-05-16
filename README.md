# ECG Trainer

12-lead ECG interpretation flashcard app. 26 cases across rhythm, ischemia, conduction, electrolyte, and other categories.

## Setup

### 1. Install Node.js (if not installed)

```bash
# Option A — official installer (recommended)
# Download from https://nodejs.org  (LTS version)

# Option B — via nvm (Node Version Manager)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
# restart terminal, then:
nvm install --lts
```

### 2. Install dependencies

```bash
cd ecg-trainer
npm install
```

### 3. Run the dev server

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

## Project structure

```
ecg-trainer/
├── public/
│   └── ecgs/           ← put real ECG images here (e.g. nsr.jpg, afib.jpg)
├── src/
│   ├── cases/
│   │   └── index.js    ← all 26 case definitions (diagnosis, findings, pearl, imageUrl)
│   ├── components/
│   │   ├── ECGImage.jsx ← renders image or placeholder grid
│   │   ├── Menu.jsx     ← start screen with category/difficulty filters
│   │   ├── Quiz.jsx     ← flashcard quiz mode
│   │   ├── Results.jsx  ← score summary + retry missed
│   │   └── Review.jsx   ← browse all cases
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
└── package.json
```

## Adding real ECG images

1. Drop image files into `public/ecgs/` (e.g. `nsr.jpg`, `afib.jpg`)
2. Update `imageUrl` for each case in `src/cases/index.js`:

```js
// before
imageUrl: null,

// after
imageUrl: '/ecgs/nsr.jpg',
```

Images in `public/` are served as static assets. JPEG at ~600px wide, quality 0.5 keeps each file ~30–35 KB.

## Build for production

```bash
npm run build
```

Output goes to `dist/`. Serve it with any static host (Netlify, Vercel, GitHub Pages).
