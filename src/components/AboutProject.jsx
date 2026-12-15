import React from 'react';
import { GraduationCap, Layers, Shield, Cpu, ArrowRight } from 'lucide-react';
import { WORKFLOW_STAGES } from '../data/bankingOptions.js';

export default function AboutProject() {
  const stack = [
    { name: 'React 18 + Vite', role: 'Fast, component-based SaaS user interface' },
    { name: 'Tailwind CSS', role: 'Clean navy/blue responsive dashboard styling' },
    { name: 'Node.js + Express', role: 'Secure backend API proxy & prompt builder' },
    { name: 'Google Gemini API', role: 'AI language model via server-side environment key' },
    { name: 'localStorage', role: 'Client-side persistence for generation history' },
  ];

  return (
    <div className="space-y-6 animate-fade-slide">
      {/* Case Study Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
          <GraduationCap className="h-4 w-4" />
          First-Year B.Tech Computer Science Case Study
        </div>
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-navy-900">
          Case Study No. 121 – App Microcopy and User Stories (AI for a UX Writing Team)
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
          <strong>ClearCopy AI</strong> demonstrates how structured prompt engineering helps UX
          writing teams turn stressful, jargon-heavy banking alerts into clear, calm, and accessible
          in-app communication.
        </p>

        {/* End-to-End Flow */}
        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
            End-to-End System Flow
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {WORKFLOW_STAGES.map((stage, i) => (
              <React.Fragment key={stage.step}>
                <span className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 shadow-sm">
                  {stage.step}. {stage.title}
                </span>
                {i < WORKFLOW_STAGES.length - 1 && (
                  <ArrowRight className="h-4 w-4 text-brand-600" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture & Security */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
          <div className="flex items-center gap-2.5">
            <div className="rounded-xl bg-brand-50 p-2 text-brand-600">
              <Layers className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold text-navy-900">Technology Stack</h3>
          </div>
          <div className="mt-4 space-y-2.5">
            {stack.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-2.5 text-xs"
              >
                <span className="font-bold text-navy-900">{item.name}</span>
                <span className="text-slate-600">{item.role}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
          <div className="flex items-center gap-2.5">
            <div className="rounded-xl bg-emerald-50 p-2 text-emerald-600">
              <Shield className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold text-navy-900">API Security & Demo Mode</h3>
          </div>
          <ul className="mt-4 space-y-3 text-xs leading-relaxed text-slate-600">
            <li className="flex items-start gap-2">
              <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
              <span>
                <strong>Backend Proxy Architecture:</strong> The React frontend never holds or sends
                the Gemini API key. All AI requests go to the Express server (<code className="font-mono">/api/generate</code>),
                which reads <code className="font-mono">GEMINI_API_KEY</code> from <code className="font-mono">.env</code>.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
              <span>
                <strong>Transparent Demo Mode:</strong> When no API key is configured, ClearCopy AI
                clearly labels responses as Demo Mode sample outputs rather than pretending they came
                from a live AI model.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
              <span>
                <strong>Honest Quality Evaluation:</strong> Automated quality scores check clarity,
                reassurance, grammar, length, and actionability as UX writing guidance—never claiming
                automated legal or banking compliance.
              </span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
