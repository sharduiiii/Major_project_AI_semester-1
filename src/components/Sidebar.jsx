import React from 'react';
import {
  LayoutDashboard,
  Sparkles,
  BookOpenCheck,
  Terminal,
  ShieldCheck,
  History,
  Info,
  X,
} from 'lucide-react';

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'generator', label: 'AI Microcopy Generator', icon: Sparkles },
  { id: 'stories', label: 'User Stories', icon: BookOpenCheck },
  { id: 'prompts', label: 'Prompt Engineering', icon: Terminal },
  { id: 'styleguide', label: 'Style Guide', icon: ShieldCheck },
  { id: 'history', label: 'History', icon: History },
  { id: 'about', label: 'About Project', icon: Info },
];

export default function Sidebar({ activeTab, onSelectTab, mobileOpen, onCloseMobile, historyCount }) {
  const navContent = (
    <div className="flex h-full flex-col bg-navy-900 text-slate-100">
      {/* Brand Header */}
      <div className="flex items-center justify-between border-b border-slate-800 px-5 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-lg shadow-brand-600/30">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5 text-white"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 3l8 4v5c0 5.25-3.5 9.74-8 11-4.5-1.26-8-5.75-8-11V7l8-4z" />
              <path d="M9 12l2 2 4-4" />
            </svg>
          </div>
          <div>
            <div className="text-base font-bold tracking-tight text-white">ClearCopy AI</div>
            <div className="text-[11px] font-medium text-slate-400">Banking UX Assistant</div>
          </div>
        </div>
        {mobileOpen && (
          <button
            onClick={onCloseMobile}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        <div className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          Workspace
        </div>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                onSelectTab(item.id);
                onCloseMobile?.();
              }}
              className={`group flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-600/25'
                  : 'text-slate-300 hover:bg-navy-800 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon
                  className={`h-4 w-4 transition-colors ${
                    isActive ? 'text-white' : 'text-slate-400 group-hover:text-brand-200'
                  }`}
                />
                <span>{item.label}</span>
              </span>
              {item.id === 'history' && historyCount > 0 && (
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    isActive ? 'bg-white/20 text-white' : 'bg-navy-800 text-slate-300'
                  }`}
                >
                  {historyCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Case Study Footer Card */}
      <div className="border-t border-slate-800 p-4">
        <div className="rounded-xl border border-slate-700/70 bg-navy-800/80 p-3.5">
          <div className="flex items-center justify-between">
            <span className="rounded-md bg-brand-600/20 px-2 py-0.5 text-[11px] font-semibold text-brand-200">
              Case Study #121
            </span>
            <span className="text-[11px] text-slate-400">B.Tech CSE</span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-300">
            App Microcopy & User Stories — AI for a Banking UX Writing Team.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">{navContent}</aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-navy-950/60 backdrop-blur-sm"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 w-72 max-w-[85vw]">{navContent}</div>
        </div>
      )}
    </>
  );
}
