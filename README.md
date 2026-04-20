# Study Buddy

Study Buddy is a React web app for organizing your learning into **Subjects → Topics → Tasks**, tracking progress on a dashboard, planning revisions, and generating **AI summaries + flashcards** from your study content.

## Features

- **Subjects / Topics / Tasks**
  - Persisted in browser **localStorage**
  - Status tracking (Completed / Revision / Overdue, etc.)
- **Dashboard**
  - Stats + weekly productivity chart
- **Revision Planner**
  - Focus view for revision items
- **AI Tools (OpenRouter)**
  - Generate **Summary** and **Flashcards** from a Topic or Task’s `content`
  - Clear in-UI error reporting (e.g., 401 invalid API key)
- **Mobile friendly**
  - Responsive UI + **bottom navigation** on mobile

## Setup

```bash
npm install
npm start
```

Open `http://localhost:3000`.

## Configure AI (OpenRouter)

- Click the **⚙️** button in the top bar.
- Paste your **OpenRouter API key** (should start with `sk-or-`), then save.

If you see **401 Unauthorized**, clear and re-save the key.

## Build

```bash
npm run build
```

## Branding

- App title: **Study Buddy** (`public/index.html`)
- Icons: `public/study-buddy-logo.png` + `public/manifest.json`
