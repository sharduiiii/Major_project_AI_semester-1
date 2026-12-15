import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar.jsx';
import TopBar from './components/TopBar.jsx';
import Dashboard from './components/Dashboard.jsx';
import MicrocopyGenerator from './components/MicrocopyGenerator.jsx';
import UserStories from './components/UserStories.jsx';
import PromptEngineering from './components/PromptEngineering.jsx';
import StyleGuide from './components/StyleGuide.jsx';
import HistoryView from './components/HistoryView.jsx';
import AboutProject from './components/AboutProject.jsx';
import {
  loadHistory,
  addHistoryEntry,
  deleteHistoryEntry,
  clearAllHistory,
} from './utils/storage.js';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [history, setHistory] = useState(() => loadHistory());
  const [aiStatus, setAiStatus] = useState({
    aiConfigured: false,
    mode: 'demo',
    model: 'Demo Mode (Built-in Sample Engine)',
  });

  const [formState, setFormState] = useState({
    messageType: 'Error Message',
    situation: 'Payment Failed',
    emotion: 'Worried',
    tone: 'Reassuring',
    characterLimit: 140,
    additionalInstructions: '',
  });

  useEffect(() => {
    async function checkHealth() {
      try {
        const res = await fetch('/api/health');
        if (res.ok) {
          const data = await res.json();
          setAiStatus(data);
        }
      } catch {
        // Keep fallback status if backend isn't reachable yet
      }
    }
    checkHealth();
  }, []);

  function handleSaveResult(entry) {
    const next = addHistoryEntry(entry);
    setHistory(next);
  }

  function handleDeleteHistory(id) {
    const next = deleteHistoryEntry(id);
    setHistory(next);
  }

  function handleClearHistory() {
    const next = clearAllHistory();
    setHistory(next);
  }

  function handleLoadPreset(preset) {
    setFormState((prev) => ({
      ...prev,
      messageType: preset.messageType,
      situation: preset.situation,
      emotion: preset.emotion,
      tone: preset.tone,
    }));
    setActiveTab('generator');
  }

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        historyCount={history.length}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          activeTab={activeTab}
          aiStatus={aiStatus}
          onOpenMobile={() => setMobileOpen(true)}
          onQuickGenerate={() => setActiveTab('generator')}
        />

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {activeTab === 'dashboard' && (
            <Dashboard
              history={history}
              aiStatus={aiStatus}
              onNavigate={setActiveTab}
              onLoadPreset={handleLoadPreset}
            />
          )}

          {activeTab === 'generator' && (
            <MicrocopyGenerator
              formState={formState}
              onChangeForm={setFormState}
              aiStatus={aiStatus}
              onSaveResult={handleSaveResult}
              onOpenPromptTab={() => setActiveTab('prompts')}
            />
          )}

          {activeTab === 'stories' && <UserStories aiStatus={aiStatus} />}

          {activeTab === 'prompts' && (
            <PromptEngineering
              formState={formState}
              onGoToGenerator={() => setActiveTab('generator')}
            />
          )}

          {activeTab === 'styleguide' && (
            <StyleGuide onGoToGenerator={() => setActiveTab('generator')} />
          )}

          {activeTab === 'history' && (
            <HistoryView
              history={history}
              onDeleteEntry={handleDeleteHistory}
              onClearAll={handleClearHistory}
            />
          )}

          {activeTab === 'about' && <AboutProject />}
        </main>
      </div>
    </div>
  );
}
