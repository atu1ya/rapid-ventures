"use client";

import { FormEvent, useState } from "react";

type Decree = {
  winner: string;
  faultSplit: string;
  precedent: string;
  sentence: string;
};

export default function Home() {
  const [yourArgument, setYourArgument] = useState("");
  const [theirArgument, setTheirArgument] = useState("");
  const [loading, setLoading] = useState(false);
  const [decree, setDecree] = useState<Decree | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function onSubmitToJudge(event: FormEvent) {
    event.preventDefault();
    if (loading) {
      return;
    }

    setLoading(true);
    setError(null);
    setDecree(null);

    try {
      const response = await fetch("/api/judge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ yourArgument, theirArgument }),
      });

      if (!response.ok) {
        throw new Error("Judge unavailable");
      }

      setDecree((await response.json()) as Decree);
    } catch {
      setError("Court is in recess. Please submit again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_15%_0%,#2d1538,transparent_36%),radial-gradient(circle_at_85%_20%,#12334a,transparent_30%),#080816] px-4 py-10 text-slate-100 sm:px-8">
      <main className="mx-auto w-full max-w-6xl space-y-7">
        <header>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-fuchsia-200">Claims-Court</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight">Argue It In Front Of The Internet Judge</h1>
        </header>

        <form onSubmit={onSubmitToJudge} className="grid gap-5 lg:grid-cols-2">
          <label className="rounded-2xl border border-fuchsia-300/20 bg-slate-950/60 p-4">
            <span className="mb-2 block text-sm font-semibold text-fuchsia-200">Your Argument</span>
            <textarea
              value={yourArgument}
              onChange={(event) => setYourArgument(event.target.value)}
              className="h-64 w-full resize-none rounded-xl border border-slate-700 bg-slate-900 px-3 py-3 text-sm leading-6 outline-none transition focus:border-fuchsia-300"
              placeholder="Lay out your case. Facts, receipts, timeline, drama."
            />
          </label>

          <label className="rounded-2xl border border-cyan-300/20 bg-slate-950/60 p-4">
            <span className="mb-2 block text-sm font-semibold text-cyan-200">Their Argument</span>
            <textarea
              value={theirArgument}
              onChange={(event) => setTheirArgument(event.target.value)}
              className="h-64 w-full resize-none rounded-xl border border-slate-700 bg-slate-900 px-3 py-3 text-sm leading-6 outline-none transition focus:border-cyan-300"
              placeholder="Paste what the other side keeps insisting is true."
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="lg:col-span-2 rounded-xl bg-gradient-to-r from-fuchsia-500 to-cyan-400 px-6 py-4 text-base font-semibold text-slate-950 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Court is deliberating..." : "Submit to the Judge"}
          </button>
        </form>

        {error ? <p className="text-sm text-rose-300">{error}</p> : null}

        {decree ? (
          <section className="relative overflow-hidden rounded-3xl border border-cyan-300/50 bg-slate-950/80 p-8 shadow-[0_0_30px_rgba(45,212,191,0.35)]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(232,121,249,0.2),transparent_40%),radial-gradient(circle_at_100%_100%,rgba(34,211,238,0.15),transparent_45%)]" />
            <div className="relative">
              <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">Official Court Decree</p>
              <h2 className="mt-2 text-2xl font-bold text-white">Case #RV-{Math.floor(Math.random() * 9000) + 1000}</h2>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-cyan-200/25 bg-slate-900/60 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-cyan-200/80">Winner</p>
                  <p className="mt-1 text-lg font-semibold">{decree.winner}</p>
                </div>
                <div className="rounded-xl border border-fuchsia-200/25 bg-slate-900/60 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-fuchsia-200/80">Fault Split</p>
                  <p className="mt-1 text-lg font-semibold">{decree.faultSplit}</p>
                </div>
              </div>

              <div className="mt-4 space-y-3 text-sm leading-7 text-slate-200">
                <p>
                  <span className="font-semibold text-cyan-100">Precedent:</span> {decree.precedent}
                </p>
                <p>
                  <span className="font-semibold text-fuchsia-100">Sentence:</span> {decree.sentence}
                </p>
              </div>
            </div>
          </section>
        ) : null}
      </main>
    </div>
  );
}
