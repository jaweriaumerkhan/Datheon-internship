# My Checklist

A space-themed task manager built with React + Vite.

## Features
- Welcome page: enter your name and the whole dashboard is personalised
- Add, edit, complete, delete, search and filter tasks (list and board view)
- Focus timer (15 / 25 / 45 min), calendar, recent activity, deadline alert
- AI assistant that plans your day from your tasks
- Dark / light theme, responsive layout, data saved in the browser (per user)

## Run locally
```bash
npm install
npm run dev
```
Open the URL shown in the terminal (usually http://localhost:5173).

## Build and deploy
```bash
npm run build
```
Upload the `dist` folder to Vercel, Netlify or GitHub Pages.

## About the AI assistant
`src/components/AIAssistant.jsx` calls the Anthropic API and falls back to a built-in planner if the call fails.
Never put an API key in front-end code. For a deployed site, create a small backend (for example a Vercel
serverless function) that holds the key, and change the `fetch` URL in `AIAssistant.jsx` to your endpoint.

## Project structure
```
my-checklist/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx            (welcome page or dashboard)
    ├── utils.js           (storage, dates, seed tasks)
    ├── styles.css
    └── components/
        ├── Art.jsx        (astronaut, robot, planets, logo - SVG)
        ├── Login.jsx
        ├── Dashboard.jsx
        ├── AIAssistant.jsx
        ├── Focus.jsx
        ├── Calendar.jsx
        └── Ring.jsx
```

## Standalone version
`standalone/my-checklist.html` is the whole app bundled into one file. Double-click it to open it in a browser (no install needed).

## Connecting the AI (so it answers any question)
The assistant answers any question (for example "explain Euler's formula" or "write an answer to this question"),
but it needs a server that holds your API key. Without it the app shows an honest "AI is not connected" message.

1. Create an API key at https://console.anthropic.com
2. Push this project to GitHub and import it in Vercel.
3. In Vercel > Settings > Environment Variables add `ANTHROPIC_API_KEY` (your key) and `VITE_AI_URL` = `/api/chat`.
4. Redeploy. The function in `api/chat.js` forwards chat requests to the AI.

To test locally, install the Vercel CLI (`npm i -g vercel`), copy `.env.example` to `.env`, put your key in `.env.local` as
`ANTHROPIC_API_KEY=...`, then run `vercel dev`. Never commit your key to GitHub.
