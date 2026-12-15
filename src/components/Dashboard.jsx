import React from 'react';
import {
  Sparkles,
  MessageSquareText,
  TrendingUp,
  ShieldCheck,
  ArrowRight,
  Clock,
  BookOpenCheck,
  Terminal,
} from 'lucide-react';
import { WORKFLOW_STAGES } from '../data/bankingOptions.js';
import { STYLE_GUIDE_RULES } from '../data/styleGuide.js';

export default function Dashboard({ history, aiStatus, onNavigate, onLoadPreset }) {
  const totalGenerated = history.length;
  const avgBestScore = totalGenerated
    ? Math.round(
        history.reduce((sum, item) => sum + (item.versions?.best?.quality?.overallScore || 0), 0) /
          totalGenerated
      )
    : 0;
  const avgPoorScore = totalGenerated
    ? Math.round(
        history.reduce((sum, item) => sum + (item.versions?.poor?.quality?.overallScore || 0), 0) /
          totalGenerated
      )
    : 0;
  const scoreLift = totalGenerated ? avgBestScore - avgPoorScore : 0;

  const quickScenarios = [
    {
      situation: 'Payment Failed',
      messageType: 'Error Message',
      emotion: 'Worried',
      tone: 'Reassuring',
      badge: 'High Anxiety',
    },
    {
      situation: 'Account Temporarily Locked',
      messageType: 'Error Message',
      emotion: 'Frustrated',
      tone: 'Reassuring',
      badge: 'Security',
    },
    {
      situation: 'Money Transfer Pending',
      messageType: 'Notification',
      emotion: 'Confused',
      tone: 'Professional',
      badge: 'Status Update',
    },
    {
      situation: 'Transaction Successful',
      messageType: 'Success Message',
      emotion: 'Happy',
      tone: 'Friendly',
      badge: 'Confirmation',
    },
  ];

  return (
    <div className="space-y-6 animate-fade-slide">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-navy-900 via-navy-800 to-brand-800 p-6 text-white shadow-elevated sm:p-8">
        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-brand-100">
              <span>Case Study No. 121</span>
              <span>•</span>
              <span>AI for a Banking UX Writing Team</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Turn confusing banking alerts into clear, reassuring microcopy.
            </h2>
            <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
              ClearCopy AI demonstrates how structured prompt engineering transforms vague error
              messages into accessible, brand-compliant banking communication across three progressive
              quality tiers.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => onNavigate('generator')}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-500"
              >
                <Sparkles className="h-4 w-4" />
                Launch AI Microcopy Generator
              </button>
              <button
                onClick={() => onNavigate('prompts')}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/20"
              >
                <Terminal className="h-4 w-4" />
                Explore Prompt Engineering
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-white/15 bg-navy-950/50 p-4 backdrop-blur-sm lg:w-72">
            <div className="text-xs font-semibold uppercase tracking-wider text-brand-200">
              Engine Status
            </div>
            <div className="mt-1.5 text-base font-bold text-white">
              {aiStatus?.aiConfigured ? 'Gemini API Connected' : 'Demo Mode Active'}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              {aiStatus?.aiConfigured
                ? `Live AI generation powered by ${aiStatus.model}.`
                : 'Showing clearly labeled sample outputs. Add GEMINI_API_KEY in .env to enable live Gemini responses.'}
            </p>
          </div>
        </div>
      </section>

      {/* Metrics Row */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Total Messages Generated
            </span>
            <div className="rounded-lg bg-brand-50 p-2 text-brand-600">
              <MessageSquareText className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 text-3xl font-bold text-navy-900">{totalGenerated}</div>
          <p className="mt-1 text-xs text-slate-500">Saved locally in browser history</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Avg. Best Version Score
            </span>
            <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
              <TrendingUp className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 text-3xl font-bold text-navy-900">
            {totalGenerated ? `${avgBestScore}/100` : '—'}
          </div>
          <p className="mt-1 text-xs text-slate-500">Across 7 UX & accessibility checks</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Prompt Quality Lift
            </span>
            <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
              <Sparkles className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 text-3xl font-bold text-navy-900">
            {totalGenerated ? `+${scoreLift} pts` : '—'}
          </div>
          <p className="mt-1 text-xs text-slate-500">Poor prompt vs. Engineered prompt</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Style Guide Rules
            </span>
            <div className="rounded-lg bg-slate-100 p-2 text-navy-800">
              <ShieldCheck className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 text-3xl font-bold text-navy-900">{STYLE_GUIDE_RULES.length}</div>
          <p className="mt-1 text-xs text-slate-500">Embedded directly into AI prompts</p>
        </div>
      </section>

      {/* End-to-End Pipeline Visualization */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-base font-bold text-navy-900">
              ClearCopy AI UX Writing Pipeline
            </h3>
            <p className="text-xs text-slate-500">
              How user context and prompt engineering produce reliable banking microcopy
            </p>
          </div>
          <button
            onClick={() => onNavigate('about')}
            className="text-xs font-semibold text-brand-600 hover:text-brand-700"
          >
            Read Case Study Details →
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {WORKFLOW_STAGES.map((stage, idx) => (
            <div
              key={stage.step}
              className="relative flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/80 p-3.5"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-navy-900 text-[11px] font-bold text-white">
                  {stage.step}
                </span>
                {idx < WORKFLOW_STAGES.length - 1 && (
                  <ArrowRight className="hidden h-4 w-4 text-slate-400 lg:block" />
                )}
              </div>
              <div className="mt-3">
                <div className="text-xs font-bold text-navy-900">{stage.title}</div>
                <div className="mt-0.5 text-[11px] leading-snug text-slate-500">{stage.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Presets & Recent Generations */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Quick Launch Scenarios */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card lg:col-span-5">
          <h3 className="text-base font-bold text-navy-900">Quick-Start Banking Scenarios</h3>
          <p className="mt-0.5 text-xs text-slate-500">
            Click any scenario to pre-fill the AI Microcopy Generator
          </p>
          <div className="mt-4 space-y-2.5">
            {quickScenarios.map((preset) => (
              <button
                key={preset.situation}
                onClick={() => onLoadPreset(preset)}
                className="group flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-left transition hover:border-brand-300 hover:bg-brand-50/50"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-navy-900">{preset.situation}</span>
                    <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600 shadow-sm">
                      {preset.badge}
                    </span>
                  </div>
                  <div className="mt-1 text-xs text-slate-500">
                    {preset.messageType} • User: {preset.emotion} • Tone: {preset.tone}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-brand-600" />
              </button>
            ))}
          </div>

          <button
            onClick={() => onNavigate('stories')}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-2.5 text-xs font-semibold text-navy-900 transition hover:bg-slate-50"
          >
            <BookOpenCheck className="h-4 w-4 text-brand-600" />
            Try User Stories Generator
          </button>
        </div>

        {/* Recent Generations */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card lg:col-span-7">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-navy-900">Recent Generations</h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Latest microcopy comparisons saved in your workspace
              </p>
            </div>
            <button
              onClick={() => onNavigate('history')}
              className="text-xs font-semibold text-brand-600 hover:text-brand-700"
            >
              View All History →
            </button>
          </div>

          {history.length === 0 ? (
            <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
              <p className="text-sm font-medium text-slate-700">No generations yet</p>
              <p className="mt-1 text-xs text-slate-500">
                Head to the AI Microcopy Generator to create your first 3-level comparison.
              </p>
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {history.slice(0, 4).map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 transition hover:border-slate-300"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-navy-900 px-2 py-0.5 text-[11px] font-semibold text-white">
                        {item.input?.messageType}
                      </span>
                      <span className="text-sm font-semibold text-navy-900">
                        {item.input?.situation}
                      </span>
                      {item.isDemo && (
                        <span className="rounded-md bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
                          Demo
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-emerald-700">
                        Best: {item.versions?.best?.quality?.overallScore ?? '—'}/100
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {new Date(item.createdAt).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>
                  </div>
                  <p className="mt-2 rounded-lg border border-slate-200/80 bg-white px-3 py-2 text-sm text-slate-800">
                    “{item.versions?.best?.message}”
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
