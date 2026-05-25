"use client";

import { FormEvent, useMemo, useState } from "react";

type AnalyzeResult = {
  teaser: string;
  fullReport: string;
  hasMore: boolean;
};

export default function Home() {
  const [fullName, setFullName] = useState("");
  const [location, setLocation] = useState("");
  const [age, setAge] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [paid, setPaid] = useState(false);
  const [result, setResult] = useState<AnalyzeResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const isFormReady = useMemo(() => {
    return fullName.trim() && location.trim() && age.trim();
  }, [age, fullName, location]);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!isFormReady || loading) {
      return;
    }

    setError(null);
    setPaid(false);
    setLoading(true);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          location,
          age,
          imageName: imageFile?.name ?? null,
        }),
      });

      if (!response.ok) {
        throw new Error("Analysis request failed");
      }

      setResult((await response.json()) as AnalyzeResult);
    } catch {
      setError("The stars are noisy right now. Try another reading in a moment.");
    } finally {
      setLoading(false);
    }
  }

  async function onUnlock() {
    if (!result || paymentLoading || paid) {
      return;
    }

    setPaymentLoading(true);
    await new Promise((resolve) => {
      setTimeout(resolve, 2000);
    });
    setPaymentLoading(false);
    setPaid(true);
  }

  const displayText = result ? (paid ? result.fullReport : result.teaser) : "";

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_15%_15%,#5b2f79_0%,transparent_30%),radial-gradient(circle_at_80%_0%,#1e3b6e_0%,transparent_28%),#090712] px-4 py-10 text-slate-100 sm:px-8">
      <main className="mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-[420px_1fr]">
        <section className="rounded-3xl border border-violet-300/25 bg-slate-900/70 p-6 shadow-[0_0_60px_rgba(87,56,136,0.25)] backdrop-blur">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-violet-200/80">Astro-Insights</p>
          <h1 className="text-3xl font-bold tracking-tight">Signal Your Destiny</h1>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Enter your details and upload an aura snapshot for a localized cosmic teaser report.
          </p>

          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <input
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              placeholder="Full Name"
              className="w-full rounded-xl border border-violet-300/30 bg-slate-950/80 px-4 py-3 outline-none transition focus:border-violet-300"
            />
            <input
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="Location"
              className="w-full rounded-xl border border-violet-300/30 bg-slate-950/80 px-4 py-3 outline-none transition focus:border-violet-300"
            />
            <input
              value={age}
              onChange={(event) => setAge(event.target.value.replace(/[^0-9]/g, ""))}
              placeholder="Age"
              className="w-full rounded-xl border border-violet-300/30 bg-slate-950/80 px-4 py-3 outline-none transition focus:border-violet-300"
            />

            <label className="block cursor-pointer rounded-xl border border-dashed border-cyan-300/40 bg-cyan-900/10 p-4 text-sm text-cyan-100">
              <span className="block font-semibold">Image Upload Dropzone</span>
              <span className="mt-1 block text-cyan-100/70">
                {imageFile ? `Selected: ${imageFile.name}` : "Tap to add an image from your device"}
              </span>
              <input
                type="file"
                className="hidden"
                onChange={(event) => setImageFile(event.target.files?.[0] ?? null)}
              />
            </label>

            <button
              type="submit"
              disabled={!isFormReady || loading}
              className="w-full rounded-xl bg-violet-500 px-4 py-3 font-semibold text-slate-950 transition hover:bg-violet-400 disabled:cursor-not-allowed disabled:bg-violet-800"
            >
              {loading ? "Reading your constellations..." : "Generate Teaser Report"}
            </button>
            {error ? <p className="text-sm text-rose-300">{error}</p> : null}
          </form>
        </section>

        <section className="rounded-3xl border border-cyan-300/25 bg-slate-900/50 p-6 backdrop-blur">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold">Teaser Report</h2>
            {paid ? (
              <span className="rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200">
                Payment Successful
              </span>
            ) : null}
          </div>

          {!result ? (
            <p className="mt-6 text-sm leading-7 text-slate-300/75">
              Your personalized teaser appears here in two mystical paragraphs once you submit the form.
            </p>
          ) : (
            <>
              <div className="relative mt-6 overflow-hidden rounded-2xl border border-violet-200/20 bg-[#111327] p-6">
                <p className={`whitespace-pre-line text-base leading-8 text-violet-100 ${paid ? "" : "blur-[2px]"}`}>
                  {displayText}
                </p>
                {!paid ? (
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#111327] to-transparent" />
                ) : null}
              </div>

              {result.hasMore ? (
                <button
                  type="button"
                  onClick={onUnlock}
                  disabled={paymentLoading || paid}
                  className="mt-5 inline-flex items-center rounded-xl bg-cyan-300 px-4 py-3 font-semibold text-slate-950 transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:bg-cyan-900 disabled:text-cyan-200"
                >
                  {paymentLoading ? (
                    <span className="inline-flex items-center gap-2">
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-900 border-t-transparent" />
                      Processing mock payment...
                    </span>
                  ) : (
                    "Unlock Full Destiny Report ($4.99)"
                  )}
                </button>
              ) : null}
            </>
          )}
        </section>
      </main>
    </div>
  );
}
