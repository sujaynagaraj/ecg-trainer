# ECG Trainer

**Live app: [frabjous-conkies-543341.netlify.app](https://frabjous-conkies-543341.netlify.app)**

A flashcard-style web app for practising 12-lead ECG interpretation. Work through 22 real ECG cases across rhythm, ischaemia, conduction, and other categories — view the tracing, write your interpretation, then reveal the diagnosis, key findings, and a clinical pearl.

---

## What's included

- **22 cases** covering: Normal Sinus Rhythm, AF, Atrial Flutter, Sinus Bradycardia, Anterior/Inferior/Lateral STEMI, LBBB, RBBB, LVH, AV blocks (1st, Wenckebach, Mobitz II, Complete), WPW, Prolonged QT, Digitalis Effect, Brugada, Wellens Syndrome, PE, VT, and SVT
- **Real ECG images** — 17 cases sourced from the PhysioNet PTB-XL dataset; 5 from Life in the Fast Lane (LITFL)
- **Quiz mode** — filter by category and difficulty, then self-grade each answer
- **Review mode** — browse all cases with images and teaching points

---

## Prerequisites

You need two things installed before you can run this:

### 1. Node.js

Node.js is the runtime that powers the development server. If you're not sure whether you have it, open a terminal and run:

```bash
node --version
```

If you see a version number (e.g. `v20.11.0`), you're good. If not, download the **LTS** version from [nodejs.org](https://nodejs.org) and install it like any other Mac/Windows app. Restart your terminal afterwards.

### 2. A terminal

- **Mac**: use the built-in Terminal app (search "Terminal" in Spotlight)
- **Windows**: use Command Prompt, PowerShell, or Windows Terminal

---

## Getting started

### Step 1 — Download the code

If you have git installed:

```bash
git clone https://github.com/sujaynagaraj/ecg-trainer.git
cd ecg-trainer
```

Or click the green **Code** button on this page → **Download ZIP**, unzip it, then open a terminal and `cd` into the folder.

### Step 2 — Install dependencies

This downloads the libraries the app needs (they go into a `node_modules` folder that is not included in the repo):

```bash
npm install
```

You only need to do this once.

### Step 3 — Start the app

```bash
npm run dev
```

Open your browser and go to **http://localhost:5173**. The app is running locally — nothing is sent to the internet.

To stop the server, press `Ctrl + C` in the terminal.

---

## How to use the app

1. **Menu screen** — choose a category (Rhythm, Ischaemia, Conduction, Other, or All) and a difficulty level, then click Start Quiz
2. **Quiz** — you'll see a 12-lead ECG image. Write what you think the diagnosis is, then click Reveal
3. **Reveal** — the diagnosis, key ECG findings, and a clinical pearl appear. Grade yourself: Missed / Partial / Got it
4. **Results** — at the end you'll see your score and can retry any cases you missed
5. **Review mode** — accessible from the menu; lets you browse all cases without the quiz format

---

## Project structure

```
ecg-trainer/
├── public/
│   └── ecgs/           ← ECG images (JPEG)
├── scripts/
│   ├── fetch_ecgs.py   ← downloads & renders PTB-XL records as images
│   └── requirements.txt
├── src/
│   ├── cases/
│   │   └── index.js    ← all 22 case definitions (diagnosis, findings, pearl, imageUrl)
│   ├── components/
│   │   ├── ECGImage.jsx
│   │   ├── Menu.jsx
│   │   ├── Quiz.jsx
│   │   ├── Results.jsx
│   │   └── Review.jsx
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── vite.config.js
```

---

## Adding or editing cases

All case content lives in [`src/cases/index.js`](src/cases/index.js). Each case looks like this:

```js
{
  id: 'afib',
  title: 'Case 2',
  category: 'Rhythm',          // Rhythm | Ischaemia | Conduction | Other
  difficulty: 'Easy',           // Easy | Medium | Hard
  imageUrl: '/ecgs/afib.jpg',
  diagnosis: 'Atrial Fibrillation',
  findings: [
    'Irregularly irregular rhythm',
    'No distinct P waves',
    // ...
  ],
  pearl: 'The hallmark is chaotic atrial activity...',
}
```

To add a new case: copy an existing entry, change the fields, drop the image into `public/ecgs/`, and update `imageUrl` to match.

---

## ECG image sources

| Cases | Source |
|---|---|
| NSR, AF, AFL, Sinus Brady, Ant/Inf/Lat MI, LBBB, RBBB, LVH, 1AVB, Wenckebach, Mobitz II, CHB, WPW, Long QT, Digitalis | [PhysioNet PTB-XL](https://physionet.org/content/ptb-xl/) (open-access, CC BY 4.0) |
| Brugada, Wellens, PE, VT, SVT | [Life in the Fast Lane (LITFL)](https://litfl.com) |

---

## Deployment

The app is hosted for free on [Netlify](https://netlify.com) at [frabjous-conkies-543341.netlify.app](https://frabjous-conkies-543341.netlify.app).

Any push to the `main` branch automatically triggers a redeploy. To build locally:

```bash
npm run build
```

Output goes to `dist/`.
