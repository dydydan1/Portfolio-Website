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

### Put the assistant online (Cloudflare Workers AI)

Online, the same backend runs as a Cloudflare Worker (`server/worker.js`, set up in
`wrangler.jsonc`) and uses Cloudflare's own AI models through the Worker's AI binding, so
there is no API key to create or hide. The site on GitHub Pages only needs the Worker's address.

| | On your PC | Online |
| --- | --- | --- |
| Backend | `npm run dev:ai` (`server/local.js`) | Cloudflare Worker (`server/worker.js`) |
| AI | Ollama, `OLLAMA_MODEL` in `.env` | Workers AI, `AI_MODEL` in `wrangler.jsonc` |
| Settings | `.env` (copy `.env.example`) | `vars` in `wrangler.jsonc` |
| Site address of the chat | `VITE_CHAT_API_URL` in `.env.local` | `VITE_CHAT_API_URL` repository variable on GitHub |
| Allowed sites | localhost and the live site | the live site only |

Steps (you only need to do these once):

1. Create a free Cloudflare account at https://dash.cloudflare.com/sign-up.
2. In this folder, log in. This opens your browser: `npx wrangler@latest login`
3. Deploy the Worker: `npx wrangler@latest deploy`. It prints the address, like
   `https://portfolio-chat.<your-subdomain>.workers.dev`.
4. Try it from your PC (replace the address):
   `$env:CHAT_URL="https://portfolio-chat.<your-subdomain>.workers.dev/api/chat"; $env:CHAT_ORIGIN="https://dydydan1.github.io"; node scripts/ask-ai.mjs "Tell me about yourself."`
5. On GitHub, open the repository's Settings, then Secrets and variables, then Actions, then
   the Variables tab. Add a repository variable named `VITE_CHAT_API_URL` with the address
   from step 3 plus `/api/chat`. It is a plain variable, not a secret: the address is public anyway.
6. Run the Pages workflow again (push to `main`, or Actions, then the deploy workflow, then Run workflow).
   The chat button then appears on the live site.

To change the model, edit `AI_MODEL` in `wrangler.jsonc` and run `npx wrangler@latest deploy`
again. Pick a text generation model from https://developers.cloudflare.com/workers-ai/models/
that does not need the Workers Paid plan. To see the Worker's errors live: `npx wrangler@latest tail`.

To turn the chat off, delete the `VITE_CHAT_API_URL` variable on GitHub and run the Pages
workflow again: the site is built without the chat button. To also remove the backend:
`npx wrangler@latest delete`.

Free plan limits: Workers AI gives 10,000 Neurons a day for free, reset at 00:00 UTC. When
they are used up, questions fail until the next day and visitors see "The assistant has
reached its limit for today". Nothing is charged on the free plan. With the default model
one question costs very roughly 150 to 200 Neurons (the facts sent with every question are
most of it), so expect about 50 to 70 questions a day. This is an estimate from Cloudflare's
price list, not a measurement. `node scripts/check-ai.mjs` against the online Worker asks
31 questions and would use about half a day's allowance. Each visitor may ask 10 questions a
minute; Cloudflare's rate limiter counts per location and is approximate, so the Worker also
keeps its own count. Running `npx wrangler dev` uses the real AI too and counts toward the limit.

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages.
