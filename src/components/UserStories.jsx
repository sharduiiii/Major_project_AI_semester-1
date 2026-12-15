import React, { useState } from 'react';
import {
  BookOpenCheck,
  Sparkles,
  Loader2,
  Copy,
  Check,
  CheckCircle2,
  FlaskConical,
  AlertCircle,
} from 'lucide-react';
import { BANKING_SITUATIONS, USER_EMOTIONS } from '../data/bankingOptions.js';

export default function UserStories({ aiStatus }) {
  const [scenario, setScenario] = useState('Payment Failed');
  const [customScenario, setCustomScenario] = useState('');
  const [useCustom, setUseCustom] = useState(false);
  const [userPersona, setUserPersona] = useState('Everyday mobile banking customer');
  const [emotion, setEmotion] = useState('Worried');
  const [goal, setGoal] = useState(
    'Understand what happened to the transaction and know what safe action to take'
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const activeScenario = useCustom ? customScenario.trim() : scenario;

  async function generateStory(forceDemo = false) {
    if (!activeScenario) {
      setError({ message: 'Please select or enter a banking scenario.', canFallback: false });
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/user-story', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scenario: activeScenario,
          userPersona,
          emotion,
          goal,
          forceDemo,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError({
          message: data.error || 'Failed to generate user story.',
          canFallback: Boolean(data.canFallbackToDemo),
        });
        return;
      }
      setResult(data);
    } catch {
      setError({
        message: 'Could not reach the backend server.',
        canFallback: false,
      });
    } finally {
      setLoading(false);
    }
  }

  async function handleCopyStory() {
    if (!result?.story) return;
    try {
      await navigator.clipboard.writeText(result.story);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  }

  return (
    <div className="space-y-6 animate-fade-slide">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
        <div className="flex items-start gap-3 border-b border-slate-100 pb-4">
          <div className="rounded-xl bg-brand-50 p-2.5 text-brand-600">
            <BookOpenCheck className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-navy-900">
              AI Banking User Stories Generator
            </h2>
            <p className="text-xs text-slate-500">
              Convert banking edge-cases into structured Agile UX user stories and acceptance criteria
            </p>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            generateStory(false);
          }}
          className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          <div>
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Banking Scenario
              </label>
              <button
                type="button"
                onClick={() => setUseCustom((v) => !v)}
                className="text-xs font-semibold text-brand-600 hover:text-brand-700"
              >
                {useCustom ? '← Presets' : '+ Custom Scenario'}
              </button>
            </div>
            {!useCustom ? (
              <select
                value={scenario}
                onChange={(e) => setScenario(e.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-navy-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
              >
                {BANKING_SITUATIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                value={customScenario}
                onChange={(e) => setCustomScenario(e.target.value)}
                placeholder="e.g., Scheduled recurring bill payment skipped"
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
              />
            )}
          </div>

          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
              User Persona
            </label>
            <input
              type="text"
              value={userPersona}
              onChange={(e) => setUserPersona(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            />
          </div>

          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
              User Emotion
            </label>
            <select
              value={emotion}
              onChange={(e) => setEmotion(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-navy-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            >
              {USER_EMOTIONS.map((e) => (
                <option key={e.label} value={e.label}>
                  {e.label} — {e.hint}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
              User Goal
            </label>
            <input
              type="text"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            />
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 pt-4 md:col-span-2">
            <span className="text-xs text-slate-500">
              Mode: <strong>{aiStatus?.aiConfigured ? 'Gemini Live API' : 'Demo Mode'}</strong>
            </span>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Generating Story...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>Generate User Story</span>
                </>
              )}
            </button>
          </div>
        </form>
      </section>

      {error && (
        <div className="flex items-center justify-between rounded-2xl border border-rose-200 bg-rose-50 p-4 text-xs text-rose-900">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-rose-600" />
            <span>{error.message}</span>
          </div>
          {error.canFallback && (
            <button
              type="button"
              onClick={() => generateStory(true)}
              className="rounded-lg bg-white px-3 py-1.5 font-semibold ring-1 ring-rose-300"
            >
              Use Demo Sample
            </button>
          )}
        </div>
      )}

      {result && !loading && (
        <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-card animate-fade-slide">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white">
                Generated User Story
              </span>
              {result.isDemo && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                  <FlaskConical className="h-3 w-3" />
                  Demo Sample
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={handleCopyStory}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy User Story</span>
                </>
              )}
            </button>
          </div>

          <blockquote className="rounded-2xl border-l-4 border-brand-600 bg-brand-50/50 p-5 text-base font-medium leading-relaxed text-navy-900">
            “{result.story}”
          </blockquote>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-600">
                UX Acceptance Criteria
              </div>
              <ul className="mt-3 space-y-2">
                {result.acceptanceCriteria?.map((ac, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs leading-relaxed text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{ac}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Sample In-App Microcopy
                </div>
                <p className="mt-2 rounded-lg border border-slate-200 bg-white p-3 text-sm font-medium text-navy-900">
                  “{result.recommendedMicrocopy}”
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  UX Rationale
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {result.uxRationale}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
