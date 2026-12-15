import React, { useState } from 'react';
import {
  History as HistoryIcon,
  Copy,
  Check,
  Trash2,
  GitCompare,
  Search,
  FlaskConical,
  Cpu,
  X,
} from 'lucide-react';

export default function HistoryView({ history, onDeleteEntry, onClearAll }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const [compareIds, setCompareIds] = useState([]);

  const filtered = history.filter((item) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      item.input?.situation?.toLowerCase().includes(q) ||
      item.input?.messageType?.toLowerCase().includes(q) ||
      item.versions?.best?.message?.toLowerCase().includes(q)
    );
  });

  function toggleCompare(id) {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 2) return [prev[1], id];
      return [...prev, id];
    });
  }

  async function handleCopy(id, text) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // ignore
    }
  }

  const comparedItems = compareIds
    .map((id) => history.find((h) => h.id === id))
    .filter(Boolean);

  return (
    <div className="space-y-6 animate-fade-slide">
      {/* Header & Controls */}
      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-card sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-brand-50 p-2.5 text-brand-600">
            <HistoryIcon className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-navy-900">Generation History</h2>
            <p className="text-xs text-slate-500">
              Stored locally in your browser (<code className="font-mono">localStorage</code>). Select any 2 items to compare side-by-side.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter history..."
              className="w-48 rounded-xl border border-slate-200 bg-slate-50 py-2 pl-8 pr-3 text-xs text-navy-900 focus:border-brand-500 focus:bg-white focus:outline-none"
            />
          </div>

          {history.length > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear All
            </button>
          )}
        </div>
      </section>

      {/* Side-by-Side Comparison Drawer */}
      {comparedItems.length > 0 && (
        <section className="rounded-2xl border-2 border-brand-500/40 bg-brand-50/40 p-5 shadow-card">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-bold text-navy-900">
              <GitCompare className="h-4 w-4 text-brand-600" />
              <span>
                Side-by-Side Output Comparison ({comparedItems.length}/2 selected)
              </span>
            </div>
            <button
              type="button"
              onClick={() => setCompareIds([])}
              className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-medium text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
            >
              <X className="h-3.5 w-3.5" />
              Close Compare
            </button>
          </div>

          {comparedItems.length < 2 ? (
            <p className="mt-2 text-xs text-slate-600">
              Select one more history card below using “Compare” to view both side-by-side.
            </p>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {comparedItems.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-navy-900">
                      {item.input?.situation} ({item.input?.messageType})
                    </span>
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700">
                      Score: {item.versions?.best?.quality?.overallScore}/100
                    </span>
                  </div>
                  <div className="mt-2 text-[11px] text-slate-500">
                    Emotion: {item.input?.emotion} • Tone: {item.input?.tone} •{' '}
                    {item.versions?.best?.characterCount} chars
                  </div>
                  <div className="mt-3 space-y-2 text-xs">
                    <div className="rounded-lg bg-rose-50/70 p-2.5">
                      <span className="font-semibold text-rose-800">Poor: </span>
                      {item.versions?.poor?.message}
                    </div>
                    <div className="rounded-lg bg-slate-50 p-2.5">
                      <span className="font-semibold text-slate-700">Acceptable: </span>
                      {item.versions?.acceptable?.message}
                    </div>
                    <div className="rounded-lg border border-brand-200 bg-brand-50/40 p-2.5 font-medium text-navy-900">
                      <span className="font-bold text-brand-700">Best: </span>
                      {item.versions?.best?.message}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* History List */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-sm font-semibold text-slate-700">
            {history.length === 0 ? 'Your generation history is empty.' : 'No matching history items found.'}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Generate microcopy in the AI Microcopy Generator to save and compare outputs here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => {
            const isSelected = compareIds.includes(item.id);
            const best = item.versions?.best;

            return (
              <div
                key={item.id}
                className={`rounded-2xl border bg-white p-5 shadow-card transition ${
                  isSelected ? 'border-brand-500 ring-2 ring-brand-500/20' : 'border-slate-200'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-navy-900 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                        {item.input?.messageType}
                      </span>
                      <span className="text-sm font-bold text-navy-900">
                        {item.input?.situation}
                      </span>
                      {item.isDemo ? (
                        <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                          <FlaskConical className="h-3 w-3" />
                          Demo
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">
                          <Cpu className="h-3 w-3" />
                          Gemini
                        </span>
                      )}
                    </div>
                    <div className="mt-1 text-xs text-slate-500">
                      Emotion: <strong>{item.input?.emotion}</strong> • Tone:{' '}
                      <strong>{item.input?.tone}</strong> • Limit:{' '}
                      <strong>{item.input?.characterLimit} chars</strong> •{' '}
                      {new Date(item.createdAt).toLocaleString()}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleCompare(item.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                        isSelected
                          ? 'border-brand-600 bg-brand-600 text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <GitCompare className="h-3.5 w-3.5" />
                      {isSelected ? 'Selected' : 'Compare'}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopy(item.id, best?.message || '')}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          <span className="text-emerald-700">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Best</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteEntry(item.id)}
                      className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                      aria-label="Delete history item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Summary of 3 levels */}
                <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-3">
                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs">
                    <div className="font-bold text-rose-700">
                      Poor ({item.versions?.poor?.quality?.overallScore}/100)
                    </div>
                    <p className="mt-1 text-slate-700">“{item.versions?.poor?.message}”</p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs">
                    <div className="font-bold text-slate-700">
                      Acceptable ({item.versions?.acceptable?.quality?.overallScore}/100)
                    </div>
                    <p className="mt-1 text-slate-700">“{item.versions?.acceptable?.message}”</p>
                  </div>
                  <div className="rounded-xl border border-brand-200 bg-brand-50/40 p-3 text-xs">
                    <div className="font-bold text-brand-700">
                      Best ({best?.quality?.overallScore}/100 • {best?.characterCount} chars)
                    </div>
                    <p className="mt-1 font-medium text-navy-900">“{best?.message}”</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
