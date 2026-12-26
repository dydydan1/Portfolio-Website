# Dy ann Razonado | Portfolio

My personal portfolio website. It shows my projects, skills, education, and how to contact me.

**Live site:** https://dydydan1.github.io/Portfolio-Website/

## Tech stack

- React 19
- Vite 7
- Plain CSS
- GitHub Pages, deployed with GitHub Actions

## Run it locally

You need Node.js 22 and npm.

```bash
npm install
npm run dev
```

Then open http://localhost:5173/Portfolio-Website/

To make a production build, run `npm run build`. The result goes in `dist/`.

## Edit the content

Most of the text, links, skills, and projects are in [`src/data.js`](src/data.js). Photos, the demo video, and the CV are in `public/`.

### Add or pin a project

Add one entry to `projects` in `src/data.js`, with its picture in `public/work/`. It appears on the All projects page (`/projects/`) right away.

- `category` groups it, and each new category gets its own filter button.
- `pinned: true` also shows it on the home page. Keep the home page to a few pinned projects.
- `featured: true` gives one project the large card with the video. Use it on one project only.

## Contact form

The form sends messages to my email through [Web3Forms](https://web3forms.com/), so the site needs no backend.

## AI assistant (in progress)

A small backend in `server/` answers questions about you from the facts in `src/data.js`.
It runs on your PC with [Ollama](https://ollama.com) and is not on the live site yet.

1. Start Ollama and make sure the model is installed: `ollama pull qwen3:4b-instruct-2507-q4_K_M`.
2. Run `npm run dev:ai`. The backend listens on http://localhost:8787/api/chat, on this PC only.
3. Ask it something: `node scripts/ask-ai.mjs "Tell me about yourself."`
4. Check its accuracy: `node scripts/check-ai.mjs` asks about 30 questions and prints pass or fail
   with every answer. Read the answers too: word checks cannot catch every made-up detail.

To see the chat window on the site, create `.env.local` with
`VITE_CHAT_API_URL=http://localhost:8787/api/chat`, then run `npm run dev:ai` and `npm run dev`.
Without `VITE_CHAT_API_URL` the chat button is not built into the site at all, so the live
site stays as it is until a hosted backend exists.

To change the model, port, or limits, copy `.env.example` to `.env` and edit it. Run the
tests with `npm test`.

To give the assistant more to say about a project, add `assistantNotes` to it in
`src/data.js`, for example `assistantNotes: ["I led the database design."]`. Only write
facts: the assistant repeats them to visitors. The site never shows these notes. `personal.pronouns` sets the
pronouns the assistant uses for you.

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages.
