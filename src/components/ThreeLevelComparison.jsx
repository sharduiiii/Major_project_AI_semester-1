import React, { useState } from 'react';
import {
  Copy,
  Check,
  Award,
  AlertTriangle,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  Terminal,
  ArrowUpRight,
} from 'lucide-react';

function CopyButton({ text, label = 'Copy' }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-600" />
          <span className="text-emerald-700">Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}

export default function ThreeLevelComparison({ result, characterLimit }) {
  const [expandedPrompt, setExpandedPrompt] = useState({ best: false, acceptable: false, poor: false });

  if (!result?.versions) return null;

  const cards = [
    {
      key: 'poor',
      data: result.versions.poor,
      title: 'Version 1 – Poor',
      subtitle: 'Unengineered Prompt Output',
      icon: AlertTriangle,
      wrapperClass: 'border-slate-200 bg-white',
      badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
      msgBoxClass: 'border-rose-100 bg-rose-50/40 text-slate-800',
    },
    {
      key: 'acceptable',
      data: result.versions.acceptable,
      title: 'Version 2 – Acceptable',
      subtitle: 'Basic Context Prompt Output',
      icon: CheckCircle,
      wrapperClass: 'border-slate-200 bg-white',
      badgeClass: 'bg-slate-100 text-slate-700 border-slate-200',
      msgBoxClass: 'border-slate-200 bg-slate-50 text-slate-800',
    },
    {
      key: 'best',
      data: result.versions.best,
      title: 'Version 3 – Best',
      subtitle: 'Recommended ClearCopy AI Output',
      icon: Award,
      wrapperClass:
        'border-2 border-brand-600 bg-gradient-to-b from-brand-50/40 to-white shadow-elevated ring-4 ring-brand-500/10',
      badgeClass: 'bg-brand-600 text-white border-brand-600',
      msgBoxClass: 'border-brand-200 bg-white text-navy-900 font-medium shadow-sm',
      isBest: true,
    },
  ];

  return (
    <section className="space-y-4">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-lg font-bold text-navy-900">
            Three-Level Output Comparison
          </h3>
          <p className="text-xs text-slate-500">
            Synthesizing <strong className="text-navy-900">{result.input?.emotion}</strong> emotional sensitivity +{' '}
            <strong className="text-navy-900">{result.input?.tone}</strong> tone without altering banking facts
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
          <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-navy-900">
            Emotion: <strong>{result.input?.emotion}</strong>
          </span>
          <span className="rounded-lg bg-brand-50 px-2.5 py-1 text-brand-800">
            Tone: <strong>{result.input?.tone}</strong>
          </span>
          <span>
            Limit: <strong className="text-navy-900">{characterLimit} chars</strong>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-3">
        {cards.map(({ key, data, title, subtitle, icon: Icon, wrapperClass, badgeClass, msgBoxClass, isBest }) => {
          const withinLimit = data.characterCount <= characterLimit;
          const isPromptOpen = expandedPrompt[key];

          return (
            <div
              key={key}
              className={`flex flex-col justify-between rounded-2xl border p-5 transition-all ${wrapperClass}`}
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badgeClass}`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {title}
                      </span>
                      {isBest && (
                        <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                          Recommended
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-xs text-slate-500">{subtitle}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-semibold text-slate-400">Quality</div>
                    <div
                      className={`text-lg font-bold ${
                        isBest ? 'text-brand-700' : 'text-navy-900'
                      }`}
                    >
                      {data.quality?.overallScore ?? '—'}/100
                    </div>
                  </div>
                </div>

                {/* Generated Message */}
                <div className={`mt-4 rounded-xl border p-4 text-sm leading-relaxed ${msgBoxClass}`}>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Generated Microcopy
                    </span>
                    <CopyButton text={data.message} label="Copy" />
                  </div>
                  <p className="text-[15px] leading-relaxed">“{data.message}”</p>
                </div>

                {/* Metadata Chips */}
                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-medium text-slate-700">
                    Tone: <strong>{data.toneUsed}</strong>
                  </span>
                  <span
                    className={`rounded-lg px-2.5 py-1 font-medium ${
                      withinLimit
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-rose-50 text-rose-700'
                    }`}
                  >
                    {data.characterCount} / {characterLimit} chars{' '}
                    {withinLimit ? '✓' : '(Over limit)'}
                  </span>
                </div>

                {/* Quality Explanation */}
                <div className="mt-4 space-y-2.5 text-xs leading-relaxed">
                  <div>
                    <div className="font-semibold text-navy-900">Quality Explanation</div>
                    <p className="mt-0.5 text-slate-600">{data.explanation}</p>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-3">
                    <div className="flex items-center gap-1 font-semibold text-navy-900">
                      <ArrowUpRight className="h-3.5 w-3.5 text-brand-600" />
                      <span>
                        {key === 'poor'
                          ? 'Baseline Issues'
                          : 'Improvements vs. Previous Version'}
                      </span>
                    </div>
                    <p className="mt-1 text-slate-600">{data.improvementsFromPrevious}</p>
                  </div>
                </div>
              </div>

              {/* Prompt Used Accordion */}
              <div className="mt-4 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() =>
                    setExpandedPrompt((prev) => ({ ...prev, [key]: !prev[key] }))
                  }
                  className="flex w-full items-center justify-between text-xs font-semibold text-brand-700 hover:text-brand-800"
                >
                  <span className="flex items-center gap-1.5">
                    <Terminal className="h-3.5 w-3.5" />
                    Prompt Used for {data.label} Version
                  </span>
                  {isPromptOpen ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </button>

                {isPromptOpen && (
                  <div className="mt-2.5 space-y-2">
                    <div className="flex justify-end">
                      <CopyButton text={data.promptUsed} label="Copy Prompt" />
                    </div>
                    <pre className="max-h-56 overflow-auto whitespace-pre-wrap rounded-xl bg-navy-900 p-3 font-mono text-[11px] leading-relaxed text-slate-200">
                      {data.promptUsed}
                    </pre>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
