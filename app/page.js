'use client';

import Header from './components/Header';
import HabitList from './components/HabitList';
import CalendarView from './components/CalendarView';
import StatsPanel from './components/StatsPanel';
import ExportButton from './components/ExportButton';
import Toast from './components/Toast';
import { useHabits } from './context/HabitContext';

export default function Home() {
  const { hydrated } = useHabits();

  if (!hydrated) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        color: 'var(--text-muted)',
        fontSize: '1rem',
        gap: '12px',
      }}>
        <span style={{ animation: 'pulse 1.5s ease-in-out infinite' }}>✦</span>
        Loading...
      </div>
    );
  }

  return (
    <div className="app-layout">
      {/* Header */}
      <div className="app-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ flex: 1 }}>
          <Header />
        </div>
        <div style={{ marginLeft: '16px', flexShrink: 0 }}>
          <ExportButton />
        </div>
      </div>

      {/* Sidebar - Habit List */}
      <aside className="app-sidebar">
        <HabitList />
      </aside>

      {/* Main - Calendar */}
      <main className="app-main">
        <CalendarView />
      </main>

      {/* Stats Panel */}
      <aside className="app-stats">
        <StatsPanel />
      </aside>

      {/* Toast notifications */}
      <Toast />
    </div>
  );
}
