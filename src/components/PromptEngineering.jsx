import React, { useState } from 'react';
import { Copy, Check, Terminal, Sparkles } from 'lucide-react';
import { buildClientPromptPreview } from '../utils/promptPreview.js';

export default function PromptEngineering({ formState, onGoToGenerator }) {
  const [selectedLevel, setSelectedLevel] = useState('best');
  const [copied, setCopied] = useState(false);

  const preview = buildClientPromptPreview(formState);

  const levelMeta = {
    poor: {
      title: 'Level 1: Unengineered (Naive) Prompt',
      badge: 'Weak Output',
      badgeColor: 'bg-rose-100 text-rose-800',
      summary:
        'Gives the AI almost no context—no user emotion, no character limit, no accessibility rule, and no banking style guardrails. Result: robotic, blaming, or jargon-heavy text.',
      prompt: preview.poorPrompt,
      exampleOutput:
        'Error 502! Your payment failed. Check your details and retry.',
    },
    acceptable: {
      title: 'Level 2: Basic Context Prompt',
      badge: 'Average Output',
      badgeColor: 'bg-amber-100 text-amber-800',
      summary:
        'Specifies the banking situation, tone, and character limit, but still misses emotional empathy, accessibility level, and banking safety restrictions.',
      prompt: preview.acceptablePrompt,
      exampleOutput:
        'Your payment could not be completed. Please verify your payment method and try again.',
    },
    best: {
      title: 'Level 3: ClearCopy Engineered Prompt',
      badge: 'Best UX Output',
      badgeColor: 'bg-emerald-100 text-emerald-800',
      summary:
        'Assigns an expert UX Writer role, maps user emotion, sets reading-level accessibility, embeds all 9 Brand Style Guide rules, and enforces structured JSON output.',
      prompt: preview.bestPrompt,
      exampleOutput:
        'We understand this can feel concerning—your payment did not go through. Please review your payment details and recent account activity before trying again.',
    },
  };

  const active = levelMeta[selectedLevel];

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(active.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  }

  const anatomyBlocks = [
    { label: '1. Assigned AI Role', value: preview.structured.assignedRole },
    { label: '2. Banking Situation', value: preview.structured.bankingSituation },
    { label: '3. User Emotion', value: preview.structured.userEmotion },
    { label: '4. Tone Requirements', value: preview.structured.toneRequirements },
    { label: '5. Character Limit', value: preview.structured.characterLimit },
    { label: '6. Accessibility Requirements', value: preview.structured.accessibilityRequirements },
    {
      label: '7. Restrictions (Brand Style Guide)',
      value: preview.structured.restrictions.join(' • '),
    },
    { label: '8. Expected Output Format', value: preview.structured.expectedOutputFormat },
  ];

  return (
    <div className="space-y-6 animate-fade-slide">
      {/* Intro Banner */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
              <Terminal className="h-3.5 w-3.5" />
              Live Prompt Sync Enabled
            </div>
            <h2 className="mt-2 text-lg font-bold text-navy-900">
              How Prompt Engineering Improves Banking Microcopy
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
              This section shows how ClearCopy AI combines <strong>User Emotion</strong> (emotional
              sensitivity) and <strong>Desired Tone</strong> (language style) simultaneously while
              locking down banking facts (<strong>{formState.situation}</strong> •{' '}
              <strong>{formState.messageType}</strong> • Emotion:{' '}
              <strong>{formState.emotion}</strong> • Tone: <strong>{formState.tone}</strong>).
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToGenerator}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-brand-700"
          >
            <Sparkles className="h-4 w-4" />
            Edit Inputs in Generator
          </button>
        </div>
      </section>

      {/* Interactive Prompt Level Comparison */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-base font-bold text-navy-900">
              Compare Prompt Maturity Levels
            </h3>
            <p className="text-xs text-slate-500">
              Switch tabs to see how adding constraints transforms the prompt and resulting copy
            </p>
          </div>
          <div className="inline-flex rounded-xl bg-slate-100 p-1">
            {['poor', 'acceptable', 'best'].map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setSelectedLevel(lvl)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold capitalize transition ${
                  selectedLevel === lvl
                    ? 'bg-navy-900 text-white shadow-sm'
                    : 'text-slate-600 hover:text-navy-900'
                }`}
              >
                {lvl === 'poor'
                  ? '1. Poor Prompt'
                  : lvl === 'acceptable'
                  ? '2. Acceptable Prompt'
                  : '3. Engineered Prompt'}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-bold text-navy-900">{active.title}</h4>
                <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${active.badgeColor}`}>
                  {active.badge}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span className="text-emerald-700">Copied Prompt</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Prompt</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-xs leading-relaxed text-slate-600">{active.summary}</p>

            <pre className="max-h-96 overflow-auto whitespace-pre-wrap rounded-2xl border border-slate-800 bg-navy-900 p-4 font-mono text-xs leading-relaxed text-slate-100">
              {active.prompt}
            </pre>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-5 lg:col-span-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Typical Resulting Output
              </div>
              <div className="mt-3 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-navy-900 shadow-sm">
                “{active.exampleOutput}”
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-brand-100 bg-brand-50/70 p-3.5 text-xs text-brand-900">
              <div className="font-bold">Why Prompt Engineering Matters</div>
              <p className="mt-1 leading-relaxed">
                Small changes in prompt structure—especially assigning a UX persona, acknowledging
                user anxiety, and listing forbidden phrases—consistently raise clarity and trust.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8-Part Anatomy Breakdown */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
        <div>
          <h3 className="text-base font-bold text-navy-900">
            8-Component Anatomy of ClearCopy’s Engineered Prompt
          </h3>
          <p className="text-xs text-slate-500">
            Every field sent to Gemini is structured so the AI never hallucinates unsafe banking claims
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {anatomyBlocks.map((block) => (
            <div
              key={block.label}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
            >
              <div className="text-xs font-bold text-brand-700">{block.label}</div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700">{block.value}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
