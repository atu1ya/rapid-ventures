"use client";

import { FormEvent, useMemo, useState } from "react";

type ThreadMessage = {
  id: string;
  from: "customer" | "tradie";
  text: string;
};

type WebhookPayload = {
  thread: Array<{ from: "customer" | "tradie"; text: string }>;
};

export default function Home() {
  const [phone, setPhone] = useState("+61 499 012 301");
  const [messages, setMessages] = useState<ThreadMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canSimulate = useMemo(() => phone.trim().length > 6, [phone]);

  async function onSimulateMissedCall(event: FormEvent) {
    event.preventDefault();

    if (!canSimulate || loading) {
      return;
    }

    setError(null);
    setLoading(true);
    setMessages([
      {
        id: `customer-${Date.now()}`,
        from: "customer",
        text: `Missed call from ${phone}`,
      },
    ]);

    try {
      const response = await fetch("/api/webhook/twilio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone }),
      });

      if (!response.ok) {
        throw new Error("Webhook simulation failed.");
      }

      const data = (await response.json()) as WebhookPayload;
      setMessages((previous) => [
        ...previous,
        ...data.thread.map((message, index) => ({
          id: `thread-${Date.now()}-${index}`,
          ...message,
        })),
      ]);
    } catch {
      setError("Could not simulate the message flow. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_20%_10%,#c8f2e0,transparent_28%),radial-gradient(circle_at_80%_0%,#b8ddff,transparent_30%),#f4f8ff] px-4 py-10 text-slate-900 sm:px-8">
      <main className="mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-[1fr_420px]">
        <section className="rounded-3xl border border-white/70 bg-white/80 p-8 shadow-xl backdrop-blur">
          <p className="mb-3 inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800">
            Tradie-Rescue
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Never Lose A Job To A Missed Call
          </h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
            Fire a mock incoming call event and watch the automated SMS sequence respond like a live customer conversation.
          </p>

          <form onSubmit={onSimulateMissedCall} className="mt-8 space-y-4">
            <label className="block text-sm font-semibold text-slate-700" htmlFor="phone-input">
              Customer Phone Number
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="phone-input"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base outline-none ring-0 transition focus:border-emerald-500"
                placeholder="+61 499 012 301"
              />
              <button
                type="submit"
                disabled={!canSimulate || loading}
                className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-400"
              >
                {loading ? "Simulating..." : "Simulate Missed Call"}
              </button>
            </div>
            {error ? <p className="text-sm text-red-600">{error}</p> : null}
          </form>
        </section>

        <aside className="mx-auto w-full max-w-[420px]">
          <div className="rounded-[2.5rem] border-[10px] border-slate-900 bg-slate-950 p-4 shadow-2xl">
            <div className="rounded-[2rem] bg-slate-100 p-4">
              <div className="mb-4 rounded-2xl bg-white p-3 text-center shadow-sm">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">iPhone Messages</p>
                <p className="text-sm font-semibold text-slate-900">Tradie Auto-Reply</p>
              </div>

              <div className="h-[420px] space-y-3 overflow-y-auto rounded-2xl bg-[#e5ddd5] p-4">
                {messages.length === 0 ? (
                  <p className="mt-36 text-center text-sm text-slate-500">
                    Trigger the simulator to start the thread.
                  </p>
                ) : null}

                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-6 shadow ${
                      message.from === "customer"
                        ? "ml-auto bg-[#dcf8c6] text-slate-800"
                        : "mr-auto bg-white text-slate-900"
                    }`}
                  >
                    {message.text}
                  </div>
                ))}

                {loading ? (
                  <div className="mr-auto inline-flex items-center gap-2 rounded-2xl bg-white px-3 py-2 text-xs text-slate-500 shadow">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-slate-400" />
                    Tradie is typing...
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
