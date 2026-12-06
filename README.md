# Present IQ website

Marketing website for Present IQ — zero-hardware attendance and UGC 75% eligibility tracking for Indian colleges.

Built with Next.js (App Router), TypeScript and Tailwind CSS.

## Run it locally

```bash
npm install
cp .env.example .env   # then fill in the values
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command             | What it does                                              |
| ------------------- | --------------------------------------------------------- |
| `npm run dev`       | Start the development server                              |
| `npm run build`     | Production build                                          |
| `npm start`         | Serve the production build                                |
| `npm run lint`      | Lint                                                      |
| `npm run typecheck` | Type-check                                                |
| `npm run leads`     | List demo, pilot and contact requests saved on the server |

## Demo and pilot requests

The form on `/pilot` emails every request to support@presentiq.in through [Resend](https://resend.com) and saves a copy to `.data/leads.ndjson`. Set `RESEND_API_KEY` in `.env` locally and in your host's environment settings when deploying. See `.env.example` for all options.

## Docs

- `docs/DECISIONS.md` — content and design decisions
- `docs/PLACEHOLDERS.md` — what still needs filling in before launch
- `docs/EMAILJS.md` — optional EmailJS setup (alternative to Resend)
