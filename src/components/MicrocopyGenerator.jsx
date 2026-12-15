import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Loader2,
  AlertCircle,
  FlaskConical,
  Cpu,
  SlidersHorizontal,
  Terminal,
  ShieldCheck,
  ArrowUp,
} from 'lucide-react';
import {
  MESSAGE_TYPES,
  BANKING_SITUATIONS,
  USER_EMOTIONS,
  TONES,
  CHARACTER_LIMIT_PRESETS,
  describeEmotionTonePair,
} from '../data/bankingOptions.js';
import ThreeLevelComparison from './ThreeLevelComparison.jsx';
import QualityChecker from './QualityChecker.jsx';

export default function MicrocopyGenerator({
  formState,
  onChangeForm,
  aiStatus,
  onSaveResult,
  onOpenPromptTab,
}) {
  const [useCustomSituation, setUseCustomSituation] = useState(
    () => !BANKING_SITUATIONS.includes(formState.situation)
  );
  const [customSituation, setCustomSituation] = useState(() =>
    BANKING_SITUATIONS.includes(formState.situation) ? '' : formState.situation
  );

  const [loading, setLoading] = useState(false);
  const [loadingStage, setLoadingStage] = useState(0);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const formRef = useRef(null);
  const resultsRef = useRef(null);
  const pendingScrollRef = useRef(false);

  useEffect(() => {
    if (!loading) return;
    setLoadingStage(0);
    const t1 = setTimeout(() => setLoadingStage(1), 650);
    const t2 = setTimeout(() => setLoadingStage(2), 1300);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [loading]);

  // Smoothly scroll to the Results section only after generation finishes and results are mounted
  useEffect(() => {
    if (!loading && result && pendingScrollRef.current) {
      pendingScrollRef.current = false;
      requestAnimationFrame(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }, [loading, result]);

  function handleBackToGenerator() {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const effectiveSituation = useCustomSituation ? customSituation.trim() : formState.situation;

  async function runGeneration(forceDemo = false) {
    if (!effectiveSituation) {
      setError({ message: 'Please enter a banking situation before generating.', canFallback: false });
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formState,
          situation: effectiveSituation,
          forceDemo,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError({
          message: data.error || 'Failed to generate microcopy.',
          canFallback: Boolean(data.canFallbackToDemo),
        });
        return;
      }

      pendingScrollRef.current = true;
      setResult(data);
      onSaveResult({
        id: `gen-${Date.now()}`,
        createdAt: new Date().toISOString(),
        mode: data.mode,
        isDemo: Boolean(data.isDemo),
        input: data.input,
        versions: data.versions,
      });
    } catch {
      setError({
        message: 'Could not reach the ClearCopy AI backend server. Make sure the Express server is running.',
        canFallback: false,
      });
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    runGeneration(false);
  }

  const loadingLabels = [
    'Constructing engineered prompt with Brand Style Guide rules...',
    aiStatus?.aiConfigured
      ? 'Calling Gemini API for 3-level comparison...'
      : 'Running Demo Mode sample engine...',
    'Evaluating 7 UX quality & accessibility metrics...',
  ];

  return (
    <div className="space-y-6 animate-fade-slide">
      {/* Mode Info Banner */}
      {!aiStatus?.aiConfigured && (
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-3.5 text-xs text-amber-900 sm:flex-row sm:items-center">
          <div className="flex items-start gap-2.5 sm:items-center">
            <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 sm:mt-0" />
            <span>
              <strong>Demo Mode Active:</strong> No <code className="rounded bg-amber-100 px-1 py-0.5 font-mono">GEMINI_API_KEY</code> is configured in{' '}
              <code className="rounded bg-amber-100 px-1 py-0.5 font-mono">.env</code>. Outputs below use clearly labeled sample banking responses instead of live AI.
            </span>
          </div>
        </div>
      )}

      {/* Interactive Generator Form */}
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-card"
      >
        <div className="flex flex-col justify-between gap-2 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <div className="rounded-xl bg-brand-50 p-2 text-brand-600">
              <SlidersHorizontal className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-navy-900">
                Configure Banking Microcopy Request
              </h2>
              <p className="text-xs text-slate-500">
                Customize message type, user emotion, tone, and character constraints
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenPromptTab}
            className="inline-flex items-center gap-1.5 self-start rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-navy-900 transition hover:bg-slate-100 sm:self-auto"
          >
            <Terminal className="h-3.5 w-3.5 text-brand-600" />
            Preview Live Prompt Structure
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* A. Message Type */}
          <div className="space-y-2 lg:col-span-6">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
              A. Message Type
            </label>
            <div className="flex flex-wrap gap-2">
              {MESSAGE_TYPES.map((type) => {
                const active = formState.messageType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => onChangeForm({ ...formState, messageType: type })}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                      active
                        ? 'border-brand-600 bg-brand-600 text-white shadow-sm'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>

          {/* B. Banking Situation */}
          <div className="space-y-2 lg:col-span-6">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                B. Banking Situation
              </label>
              <button
                type="button"
                onClick={() => {
                  const next = !useCustomSituation;
                  setUseCustomSituation(next);
                  if (!next && !BANKING_SITUATIONS.includes(formState.situation)) {
                    onChangeForm({ ...formState, situation: BANKING_SITUATIONS[0] });
                  }
                }}
                className="text-xs font-semibold text-brand-600 hover:text-brand-700"
              >
                {useCustomSituation ? '← Choose from presets' : '+ Enter custom situation'}
              </button>
            </div>

            {!useCustomSituation ? (
              <select
                value={formState.situation}
                onChange={(e) => onChangeForm({ ...formState, situation: e.target.value })}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-navy-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
              >
                {BANKING_SITUATIONS.map((sit) => (
                  <option key={sit} value={sit}>
                    {sit}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                value={customSituation}
                onChange={(e) => {
                  setCustomSituation(e.target.value);
                  onChangeForm({ ...formState, situation: e.target.value });
                }}
                placeholder="e.g., International card blocked while traveling"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
              />
            )}
          </div>

          {/* C. User Emotion */}
          <div className="space-y-2 lg:col-span-6">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
              C. User Emotion
            </label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {USER_EMOTIONS.map(({ label, hint }) => {
                const active = formState.emotion === label;
                return (
                  <button
                    key={label}
                    type="button"
                    title={hint}
                    onClick={() => onChangeForm({ ...formState, emotion: label })}
                    className={`rounded-xl border px-3 py-2 text-left transition ${
                      active
                        ? 'border-navy-900 bg-navy-900 text-white shadow-sm'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-xs font-semibold">{label}</div>
                    <div
                      className={`mt-0.5 text-[10px] leading-snug ${
                        active ? 'text-slate-300' : 'text-slate-400'
                      }`}
                    >
                      {hint}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* D. Tone */}
          <div className="space-y-2 lg:col-span-6">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
              D. Tone
            </label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {TONES.map(({ label, desc }) => {
                const active = formState.tone === label;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => onChangeForm({ ...formState, tone: label })}
                    className={`rounded-xl border px-3 py-2 text-left transition ${
                      active
                        ? 'border-brand-600 bg-brand-50 text-brand-800 ring-1 ring-brand-600'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-xs font-semibold">{label}</div>
                    <div className="mt-0.5 text-[10px] leading-snug text-slate-500">{desc}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Emotion x Tone Live Synthesis Banner */}
          <div className="rounded-xl border border-brand-200 bg-brand-50/60 p-4 lg:col-span-12">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div className="text-xs text-navy-900">
                <span className="font-bold text-brand-700">
                  Emotion + Tone Synthesis ({formState.emotion} + {formState.tone}):
                </span>{' '}
                {describeEmotionTonePair(formState.emotion, formState.tone)}
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-white px-2.5 py-1 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                Facts stay verified & unchanged
              </span>
            </div>
          </div>

          {/* E. Character Limit */}
          <div className="space-y-2 lg:col-span-5">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                E. Maximum Character Limit
              </label>
              <span className="rounded-lg bg-navy-900 px-2.5 py-0.5 text-xs font-bold text-white">
                {formState.characterLimit} chars
              </span>
            </div>
            <input
              type="range"
              min="30"
              max="300"
              step="10"
              value={formState.characterLimit}
              onChange={(e) =>
                onChangeForm({ ...formState, characterLimit: Number(e.target.value) })
              }
              className="w-full accent-brand-600"
            />
            <div className="flex flex-wrap gap-1.5">
              {CHARACTER_LIMIT_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => onChangeForm({ ...formState, characterLimit: preset })}
                  className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                    formState.characterLimit === preset
                      ? 'border-brand-600 bg-brand-50 text-brand-700'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {preset} chars
                </button>
              ))}
            </div>
          </div>

          {/* F. Additional Instructions */}
          <div className="space-y-2 lg:col-span-7">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
              F. Additional Instructions (Optional)
            </label>
            <textarea
              rows={3}
              value={formState.additionalInstructions}
              onChange={(e) =>
                onChangeForm({ ...formState, additionalInstructions: e.target.value })
              }
              placeholder="e.g., Mention 24/7 customer support, avoid technical words, reassure user no funds were deducted..."
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="mt-6 flex flex-col items-stretch justify-between gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
          <div className="text-xs text-slate-500">
            All 9 ClearCopy Brand Style Guide rules are automatically applied during generation.
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-navy-900 to-brand-700 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand-600/20 transition hover:from-navy-800 hover:to-brand-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Generating...</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                <span>Generate with AI</span>
              </>
            )}
          </button>
        </div>

        {/* Error State near Generate button (never redirects on failure) */}
        {error && !loading && (
          <div
            role="alert"
            className="mt-4 flex flex-col justify-between gap-4 rounded-xl border border-rose-200 bg-rose-50 p-4 text-rose-900 sm:flex-row sm:items-center"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
              <div>
                <div className="text-sm font-bold">Generation Failed</div>
                <p className="mt-0.5 text-xs text-rose-800">{error.message}</p>
              </div>
            </div>
            {error.canFallback && (
              <button
                type="button"
                onClick={() => runGeneration(true)}
                className="shrink-0 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-rose-900 shadow-sm ring-1 ring-rose-300 transition hover:bg-rose-100"
              >
                Use Demo Mode Sample Instead
              </button>
            )}
          </div>
        )}
      </form>

      {/* Loading State */}
      {loading && (
        <div className="rounded-2xl border border-brand-200 bg-brand-50/70 p-6 shadow-card">
          <div className="flex items-center gap-3">
            <Loader2 className="h-5 w-5 animate-spin text-brand-600" />
            <div>
              <div className="text-sm font-bold text-navy-900">
                Running ClearCopy AI Pipeline
              </div>
              <div className="text-xs text-brand-700">{loadingLabels[loadingStage]}</div>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-44 animate-pulse rounded-xl border border-brand-100 bg-white/80 p-4"
              >
                <div className="h-4 w-28 rounded bg-slate-200" />
                <div className="mt-4 h-16 rounded bg-slate-100" />
                <div className="mt-4 h-3 w-3/4 rounded bg-slate-100" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Output Results */}
      {result && !loading && (
        <div ref={resultsRef} className="scroll-mt-24 space-y-6 animate-fade-slide">
          {/* Results Action & Source Attribution Bar */}
          <div
            className={`flex flex-col justify-between gap-3 rounded-2xl border px-4 py-3 text-xs sm:flex-row sm:items-center ${
              result.isDemo
                ? 'border-amber-200 bg-amber-50 text-amber-900'
                : 'border-emerald-200 bg-emerald-50 text-emerald-900'
            }`}
          >
            <div className="flex flex-wrap items-center gap-2 font-medium">
              {result.isDemo ? (
                <>
                  <FlaskConical className="h-4 w-4 shrink-0 text-amber-700" />
                  <span>
                    <strong>Demo Output:</strong> Generated by ClearCopy Demo Sample Engine (not live Gemini API).
                  </span>
                </>
              ) : (
                <>
                  <Cpu className="h-4 w-4 shrink-0 text-emerald-700" />
                  <span>
                    <strong>Live AI Output:</strong> Generated via Gemini API ({result.model}).
                  </span>
                </>
              )}
              <span className="rounded-md bg-white/80 px-2 py-0.5 text-[11px] font-semibold text-navy-900">
                Saved to History
              </span>
            </div>

            <button
              type="button"
              onClick={handleBackToGenerator}
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-navy-900 shadow-sm transition hover:bg-slate-50"
            >
              <ArrowUp className="h-3.5 w-3.5 text-brand-600" />
              Back to Generator
            </button>
          </div>

          <ThreeLevelComparison
            result={result}
            characterLimit={result.input?.characterLimit || formState.characterLimit}
          />

          <QualityChecker
            versions={result.versions}
            characterLimit={result.input?.characterLimit || formState.characterLimit}
            messageType={result.input?.messageType || formState.messageType}
            tone={result.input?.tone || formState.tone}
          />

          {/* Bottom Back to Generator Action */}
          <div className="flex justify-center pt-1">
            <button
              type="button"
              onClick={handleBackToGenerator}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-navy-900 shadow-card transition hover:border-brand-300 hover:bg-brand-50/40"
            >
              <ArrowUp className="h-4 w-4 text-brand-600" />
              Back to Generator
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
