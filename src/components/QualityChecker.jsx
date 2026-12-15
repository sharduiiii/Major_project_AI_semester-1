import React, { useState } from 'react';
import { ShieldAlert, CheckCircle2, Sparkles, Loader2 } from 'lucide-react';

const METRIC_LABELS = [
  { key: 'clarity', label: 'Clarity' },
  { key: 'toneConsistency', label: 'Tone Consistency' },
  { key: 'grammar', label: 'Grammar' },
  { key: 'characterLimit', label: 'Character Limit' },
  { key: 'accessibility', label: 'Accessibility' },
  { key: 'userReassurance', label: 'User Reassurance' },
  { key: 'actionability', label: 'Actionability' },
];

function scoreColor(score) {
  if (score >= 85) return 'bg-emerald-500';
  if (score >= 70) return 'bg-brand-600';
  return 'bg-amber-500';
}

function badgeColor(score) {
  if (score >= 85) return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  if (score >= 70) return 'bg-blue-50 text-brand-700 border-blue-200';
  return 'bg-amber-50 text-amber-800 border-amber-200';
}

export default function QualityChecker({ versions, characterLimit, messageType, tone }) {
  const [selectedTier, setSelectedTier] = useState('best');
  const [customText, setCustomText] = useState('');
  const [customResult, setCustomResult] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);

  const activeQuality =
    selectedTier === 'custom'
      ? customResult
      : versions?.[selectedTier]?.quality || versions?.best?.quality;

  const activeMessage =
    selectedTier === 'custom'
      ? customText
      : versions?.[selectedTier]?.message || versions?.best?.message || '';

  async function handleAnalyzeCustom(e) {
    e.preventDefault();
    if (!customText.trim()) return;
    setAnalyzing(true);
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: customText,
          characterLimit: Number(characterLimit) || 140,
          messageType,
          tone,
        }),
      });
      const data = await res.json();
      setCustomResult(data);
    } catch {
      // ignore network issue silently
    } finally {
      setAnalyzing(false);
    }
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-base font-bold text-navy-900">
            Quality & Accessibility Checker
          </h3>
          <p className="text-xs text-slate-500">
            Evaluates microcopy across 7 UX writing & accessibility dimensions (scores out of 100)
          </p>
        </div>

        {/* Tier Selector */}
        <div className="inline-flex flex-wrap gap-1.5 rounded-xl bg-slate-100 p-1">
          {versions &&
            ['poor', 'acceptable', 'best'].map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setSelectedTier(tier)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition ${
                  selectedTier === tier
                    ? 'bg-white text-navy-900 shadow-sm'
                    : 'text-slate-600 hover:text-navy-900'
                }`}
              >
                {tier} ({versions[tier]?.quality?.overallScore ?? '—'})
              </button>
            ))}
          <button
            type="button"
            onClick={() => setSelectedTier('custom')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              selectedTier === 'custom'
                ? 'bg-white text-brand-700 shadow-sm'
                : 'text-slate-600 hover:text-navy-900'
            }`}
          >
            Test Custom Copy
          </button>
        </div>
      </div>

      {selectedTier === 'custom' && (
        <form onSubmit={handleAnalyzeCustom} className="mt-4 space-y-3 rounded-xl bg-slate-50 p-4">
          <label className="block text-xs font-semibold text-navy-900">
            Enter your own banking microcopy to score against ClearCopy guidelines:
          </label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder="e.g., Payment couldn't be completed. No funds were deducted—please try again."
              className="flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            />
            <button
              type="submit"
              disabled={analyzing || !customText.trim()}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-navy-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-navy-800 disabled:opacity-50"
            >
              {analyzing ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
              Analyze Score
            </button>
          </div>
        </form>
      )}

      {activeQuality ? (
        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Overall Score & Message Preview */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-5 lg:col-span-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Overall UX Score
              </span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-4xl font-extrabold text-navy-900">
                  {activeQuality.overallScore}
                </span>
                <span className="text-sm font-medium text-slate-500">/ 100</span>
                <span
                  className={`ml-auto rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badgeColor(
                    activeQuality.overallScore
                  )}`}
                >
                  {activeQuality.overallScore >= 85
                    ? 'Excellent'
                    : activeQuality.overallScore >= 70
                    ? 'Fair'
                    : 'Needs Work'}
                </span>
              </div>

              <div className="mt-4 rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700">
                <span className="font-semibold text-slate-500">Evaluated text: </span>“{activeMessage}”
              </div>
            </div>

            {/* Suggestions */}
            <div className="mt-4 space-y-2">
              <div className="text-xs font-semibold text-navy-900">Improvement Feedback</div>
              <ul className="space-y-1.5">
                {activeQuality.suggestions?.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 7 Individual Metrics */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-8">
            {METRIC_LABELS.map(({ key, label }) => {
              const val = activeQuality.metrics?.[key] ?? 0;
              return (
                <div
                  key={key}
                  className="rounded-xl border border-slate-200/80 bg-white p-3.5"
                >
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-700">{label}</span>
                    <span className="text-navy-900">{val} / 100</span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${scoreColor(val)}`}
                      style={{ width: `${val}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="mt-5 rounded-xl border border-dashed border-slate-200 p-6 text-center text-xs text-slate-500">
          Enter custom text above and click Analyze Score to see the 7-dimension breakdown.
        </div>
      )}

      {/* Required Non-Compliance Claim Disclaimer */}
      <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
        <span>
          <strong>Disclaimer:</strong> Automated quality and accessibility scores provide heuristic UX
          writing guidance only. They do not guarantee legal, regulatory, or banking compliance.
        </span>
      </div>
    </section>
  );
}
