import React from 'react';
import { ShieldCheck, XCircle, CheckCircle2, Sparkles } from 'lucide-react';
import { STYLE_GUIDE_RULES } from '../data/styleGuide.js';

export default function StyleGuide({ onGoToGenerator }) {
  return (
    <div className="space-y-6 animate-fade-slide">
      {/* Header Banner */}
      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-brand-50 p-2.5 text-brand-600">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-navy-900">
              ClearCopy Banking Brand Style Guide
            </h2>
            <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-600 sm:text-sm">
              These 9 core UX writing rules govern every prompt ClearCopy AI sends to the language
              model, ensuring calm, transparent, accessible banking communication.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onGoToGenerator}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-brand-700"
        >
          <Sparkles className="h-4 w-4" />
          Test Rules in Generator
        </button>
      </section>

      {/* 9 Rules Grid */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {STYLE_GUIDE_RULES.map((rule) => (
          <div
            key={rule.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-card"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-900 px-2.5 py-0.5 text-[11px] font-bold text-white">
                  Rule {rule.id}
                </span>
                <span className="rounded-md bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-700">
                  {rule.category}
                </span>
              </div>
              <h3 className="mt-3 text-base font-bold text-navy-900">{rule.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{rule.why}</p>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-3">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-rose-700">
                  <XCircle className="h-3.5 w-3.5" />
                  Avoid
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">“{rule.badExample}”</p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Recommended
                </div>
                <p className="mt-1 text-xs font-medium leading-relaxed text-navy-900">
                  “{rule.goodExample}”
                </p>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
