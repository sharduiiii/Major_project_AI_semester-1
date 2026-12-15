import React from 'react';
import { Menu, Sparkles, Cpu, FlaskConical } from 'lucide-react';
import { NAV_ITEMS } from './Sidebar.jsx';

export default function TopBar({ activeTab, aiStatus, onOpenMobile, onQuickGenerate }) {
  const currentNav = NAV_ITEMS.find((n) => n.id === activeTab) || NAV_ITEMS[0];
  const isLive = aiStatus?.aiConfigured;

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white/90 px-4 py-3.5 backdrop-blur-md sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobile}
          className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-navy-900 sm:text-xl">
            {currentNav.label}
          </h1>
          <p className="hidden text-xs text-slate-500 sm:block">
            ClearCopy AI • Banking UX Microcopy & Prompt Engineering Studio
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
        {/* AI Mode Status Badge */}
        <div
          title={
            isLive
              ? `Connected to ${aiStatus.model}`
              : 'No GEMINI_API_KEY configured in .env — running clearly labeled Demo Mode'
          }
          className={`flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-medium ${
            isLive
              ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
              : 'border-amber-200 bg-amber-50 text-amber-800'
          }`}
        >
          {isLive ? (
            <>
              <Cpu className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
              <span className="hidden sm:inline">Gemini Live:</span>
              <span className="font-semibold">{aiStatus.model}</span>
            </>
          ) : (
            <>
              <FlaskConical className="h-3.5 w-3.5 shrink-0 text-amber-600" />
              <span className="font-semibold">Demo Mode</span>
              <span className="hidden lg:inline text-amber-700">(Sample Outputs)</span>
            </>
          )}
        </div>

        {activeTab !== 'generator' && (
          <button
            onClick={onQuickGenerate}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-brand-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-brand-700 sm:text-sm"
          >
            <Sparkles className="h-4 w-4" />
            <span className="hidden sm:inline">Open AI Generator</span>
            <span className="sm:hidden">Generate</span>
          </button>
        )}
      </div>
    </header>
  );
}
