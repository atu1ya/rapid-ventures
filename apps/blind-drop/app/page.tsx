"use client";

import { FormEvent, useMemo, useState } from "react";

type ChatMessage = {
  role: "user" | "bot";
  content: string;
};

type TravelStatus = {
  budget: "Low" | "Medium" | "High";
  scope: string;
  vibes: string;
};

function parseMessageForStatus(input: string, previous: TravelStatus): TravelStatus {
  const text = input.toLowerCase();
  const next = { ...previous };

  if (text.includes("cheap") || text.includes("budget") || text.includes("low-cost")) {
    next.budget = "Low";
  }
  if (text.includes("luxury") || text.includes("premium") || text.includes("first class")) {
    next.budget = "High";
  }
  if (text.includes("mid") || text.includes("balanced")) {
    next.budget = "Medium";
  }

  if (text.includes("perth") || text.includes("australia")) {
    next.scope = "AU Exit Route";
  }
  if (text.includes("europe")) {
    next.scope = "Europe Crawl";
  }
  if (text.includes("asia")) {
    next.scope = "Asia Sprint";
  }
  if (text.includes("south america")) {
    next.scope = "South America Loop";
  }

  if (text.includes("beer") || text.includes("beers") || text.includes("party")) {
    next.vibes = "Social + Nightlife";
  }
  if (text.includes("beach") || text.includes("sun")) {
    next.vibes = "Coastal + Chill";
  }
  if (text.includes("hike") || text.includes("mountain") || text.includes("nature")) {
    next.vibes = "Adventure + Nature";
  }

  return next;
}

export default function Home() {
  const [draft, setDraft] = useState("");
  const [responding, setResponding] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "bot",
      content: "Blind-Drop online. Describe your dream escape and I will tune your travel compass.",
    },
  ]);
  const [status, setStatus] = useState<TravelStatus>({
    budget: "Medium",
    scope: "Global",
    vibes: "Open-Minded",
  });

  const canSend = useMemo(() => draft.trim().length > 0 && !responding, [draft, responding]);

  async function onSend(event: FormEvent) {
    event.preventDefault();
    if (!canSend) {
      return;
    }

    const userText = draft.trim();
    setDraft("");
    setResponding(true);

    setMessages((prev) => [...prev, { role: "user", content: userText }]);
    setStatus((prev) => parseMessageForStatus(userText, prev));

    await new Promise((resolve) => {
      setTimeout(resolve, 1000);
    });

    setMessages((prev) => [
      ...prev,
      {
        role: "bot",
        content: "Got it. Adjusting your compass for a high-vibe, low-budget getaway. I am mapping your next move now.",
      },
    ]);
    setResponding(false);
  }

  return (
    <div className="min-h-screen bg-[#111217] px-4 py-8 text-zinc-100 sm:px-8">
      <main className="mx-auto grid w-full max-w-7xl gap-6 lg:grid-cols-2">
        <section className="flex min-h-[620px] flex-col rounded-3xl border border-emerald-400/20 bg-black/70 p-5 shadow-[0_0_40px_rgba(16,185,129,0.18)]">
          <div className="mb-4 flex items-center justify-between">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-emerald-300">Blind-Drop Terminal</p>
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto rounded-2xl border border-zinc-800 bg-zinc-950 p-4 font-mono text-sm">
            {messages.map((message, index) => (
              <p key={`${message.role}-${index}`} className={message.role === "bot" ? "text-emerald-300" : "text-cyan-300"}>
                <span className="text-zinc-500">{message.role === "bot" ? "bot@blind-drop" : "you@terminal"}$ </span>
                {message.content}
              </p>
            ))}
            {responding ? <p className="font-mono text-emerald-500">bot@blind-drop$ thinking...</p> : null}
          </div>

          <form onSubmit={onSend} className="mt-4 flex gap-3">
            <input
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              className="flex-1 rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 font-mono text-sm outline-none transition focus:border-emerald-400"
              placeholder="I want to get out of Perth and find cheap beers"
            />
            <button
              type="submit"
              disabled={!canSend}
              className="rounded-xl bg-emerald-400 px-4 py-3 font-mono text-sm font-bold text-zinc-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:bg-zinc-600 disabled:text-zinc-300"
            >
              Send
            </button>
          </form>
        </section>

        <section className="rounded-3xl border border-cyan-300/25 bg-gradient-to-br from-cyan-950/35 to-violet-950/30 p-6 shadow-[0_0_45px_rgba(56,189,248,0.14)]">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-200">Dynamic Travel Status</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">Mission Parameters</h1>
          <p className="mt-2 max-w-md text-sm leading-7 text-zinc-300">
            Your chat updates these values instantly, helping the planner steer toward destinations that match your signal.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-cyan-300/30 bg-black/40 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-cyan-200/85">Budget</p>
              <p className="mt-1 text-2xl font-semibold">{status.budget}</p>
            </div>
            <div className="rounded-2xl border border-violet-300/30 bg-black/40 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-violet-200/85">Geographic Scope</p>
              <p className="mt-1 text-2xl font-semibold">{status.scope}</p>
            </div>
            <div className="rounded-2xl border border-emerald-300/30 bg-black/40 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-emerald-200/85">Vibes</p>
              <p className="mt-1 text-2xl font-semibold">{status.vibes}</p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-zinc-700 bg-black/40 p-4 text-sm leading-7 text-zinc-300">
            <p>
              Try prompts with keywords such as <span className="text-cyan-200">Perth</span>, <span className="text-cyan-200">Europe</span>, <span className="text-cyan-200">cheap</span>, and <span className="text-cyan-200">beers</span>.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
