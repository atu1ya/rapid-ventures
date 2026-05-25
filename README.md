# Rapid-Ventures

Monorepo of small, self-contained prototype apps built for experimentation. All apps are implemented with Next.js (App Router), TypeScript and Tailwind CSS. They use only local mock logic (no external API SDKs or networked services).

Quick overview:

- Tradie-Rescue — missed-call simulator + mock SMS webhook
- Astro-Insights — mystical teaser report + mock analysis route
- Claims-Court — argument submitter + mock judge verdicts
- Blind-Drop — terminal-style travel chatbot + dynamic status card

Prerequisites
- Node.js 18+ (recommended)
- npm (comes with Node)

Install (from repo root)

```bash
npm install
```

Run a single app (examples)

```bash
# Run Tradie-Rescue
npm run dev:tradie

# Run Astro-Insights
npm run dev:astro

# Run Claims-Court
npm run dev:claims

# Run Blind-Drop
npm run dev:blind
```

Run multiple apps concurrently
- Open separate terminals and run the appropriate `npm run dev:<name>` command in each, or run each workspace directly:

```bash
npm run dev -w tradie-rescue
npm run dev -w astro-insights
# etc.
```

Build all apps

```bash
npm run build
```

Testing the mock endpoints

Replace `localhost:3000` with the host/port of the app you are running. If you run more than one app at once, they must be started in separate terminals and will need distinct ports.

Tradie-Rescue (simulate webhook)

```bash
curl -X POST http://localhost:3000/api/webhook/twilio \
  -H "Content-Type: application/json" \
  -d '{"phone":"+61 499 012 301"}'
```

Astro-Insights (analysis)

```bash
curl -X POST http://localhost:3000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"fullName":"Alice Moon","location":"Perth","age":"29","imageName":null}'
```

Claims-Court (judge)

```bash
curl -X POST http://localhost:3000/api/judge \
  -H "Content-Type: application/json" \
  -d '{"yourArgument":"My position is correct","theirArgument":"Their position is wrong"}'
```

Blind-Drop is interactive — open the app in your browser and use the terminal UI to send messages; keywords like `Perth`, `Europe`, `cheap`, `beers` will update the right-side status card.

Where to look in the code

- Root workspace manifest: [package.json](package.json)
- Tradie-Rescue UI: [apps/tradie-rescue/app/page.tsx](apps/tradie-rescue/app/page.tsx)
- Tradie webhook: [apps/tradie-rescue/app/api/webhook/twilio/route.ts](apps/tradie-rescue/app/api/webhook/twilio/route.ts)
- Astro UI: [apps/astro-insights/app/page.tsx](apps/astro-insights/app/page.tsx)
- Astro analyze route: [apps/astro-insights/app/api/analyze/route.ts](apps/astro-insights/app/api/analyze/route.ts)
- Claims UI: [apps/claims-court/app/page.tsx](apps/claims-court/app/page.tsx)
- Claims judge route: [apps/claims-court/app/api/judge/route.ts](apps/claims-court/app/api/judge/route.ts)
- Blind-Drop UI: [apps/blind-drop/app/page.tsx](apps/blind-drop/app/page.tsx)

Notes
- No external SDKs or network services are used; API routes simulate latency with local timeouts and return deterministic/mock data.
- If you run into port conflicts when running multiple apps, you can start each app with `PORT=3001 npm run dev -w astro-insights` (or the Windows equivalent) to assign a different port.

Enjoy exploring the prototypes — tell me if you want a consolidated script to start all apps in tmux/windows, Docker setup, or demo data seeded.
