'use client';

import { createContext, useContext, useReducer, useEffect, useState } from 'react';

const HabitContext = createContext();

const STORAGE_KEY = 'daily-habit-tracker-data';

const HABIT_COLORS = [
  { name: 'Red', value: '#f87171' },
  { name: 'Orange', value: '#fb923c' },
  { name: 'Amber', value: '#fbbf24' },
  { name: 'Green', value: '#34d399' },
  { name: 'Teal', value: '#2dd4bf' },
  { name: 'Cyan', value: '#22d3ee' },
  { name: 'Blue', value: '#60a5fa' },
  { name: 'Indigo', value: '#818cf8' },
  { name: 'Purple', value: '#a78bfa' },
  { name: 'Pink', value: '#f472b6' },
  { name: 'Rose', value: '#fb7185' },
];

const HABIT_ICONS = ['💪', '📚', '🏃', '🧘', '💧', '🎨', '✍️', '🎵', '🥗', '😴', '🧹', '💊', '🌅', '🚶', '🧠', '🎯', '⏰', '🌿', '📝', '🏋️'];

function habitReducer(state, action) {
  switch (action.type) {
    case 'SET_HABITS':
      return action.payload;
    case 'ADD_HABIT':
      return [...state, {
        id: Date.now().toString(36) + Math.random().toString(36).substr(2),
        name: action.payload.name,
        color: action.payload.color,
        icon: action.payload.icon,
        createdAt: new Date().toISOString(),
        completions: {},
      }];
    case 'EDIT_HABIT':
      return state.map(h =>
        h.id === action.payload.id
          ? { ...h, name: action.payload.name, color: action.payload.color, icon: action.payload.icon }
          : h
      );
    case 'DELETE_HABIT':
      return state.filter(h => h.id !== action.payload);
    case 'TOGGLE_COMPLETION': {
      const { habitId, date } = action.payload;
      return state.map(h => {
        if (h.id !== habitId) return h;
        const completions = { ...h.completions };
        if (completions[date]) {
          delete completions[date];
        } else {
          completions[date] = true;
        }
        return { ...h, completions };
      });
    }
    default:
      return state;
  }
}

// Helper functions
function formatDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getStreak(habit) {
  let streak = 0;
  const today = new Date();
  const d = new Date(today);
  while (true) {
    const key = formatDate(d);
    if (habit.completions[key]) {
      streak++;
      d.setDate(d.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

function getBestStreak(habit) {
  const dates = Object.keys(habit.completions).sort();
  if (dates.length === 0) return 0;
  let best = 1;
  let current = 1;
  for (let i = 1; i < dates.length; i++) {
    const prev = new Date(dates[i - 1]);
    const curr = new Date(dates[i]);
    const diff = (curr - prev) / (1000 * 60 * 60 * 24);
    if (diff === 1) {
      current++;
      best = Math.max(best, current);
    } else {
      current = 1;
    }
  }
  return best;
}

function getCompletionRate(habit, days = 30) {
  const today = new Date();
  let completed = 0;
  const createdAt = new Date(habit.createdAt);
  let activeDays = 0;
  for (let i = 0; i < days; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    if (d < createdAt) break;
    activeDays++;
    const key = formatDate(d);
    if (habit.completions[key]) completed++;
  }
  return activeDays > 0 ? Math.round((completed / activeDays) * 100) : 0;
}

function getWeeklyData(habit) {
  const today = new Date();
  const data = [];
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    data.push({
      day: dayNames[d.getDay()],
      completed: !!habit.completions[formatDate(d)],
      date: formatDate(d),
    });
  }
  return data;
}

export function HabitProvider({ children }) {
  const [habits, dispatch] = useReducer(habitReducer, []);
  const [hydrated, setHydrated] = useState(false);
  const [selectedHabitId, setSelectedHabitId] = useState(null);
  const [toast, setToast] = useState(null);

  // Hydrate from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        dispatch({ type: 'SET_HABITS', payload: JSON.parse(stored) });
      }
    } catch (e) {
      console.error('Failed to load habits:', e);
    }
    setHydrated(true);
  }, []);

  // Persist to localStorage
  useEffect(() => {
    if (hydrated) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
      } catch (e) {
        console.error('Failed to save habits:', e);
      }
    }
  }, [habits, hydrated]);

  // Toast auto-dismiss
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const addHabit = (name, color, icon) => {
    dispatch({ type: 'ADD_HABIT', payload: { name, color, icon } });
    showToast(`"${name}" added! 🎉`);
  };

  const editHabit = (id, name, color, icon) => {
    dispatch({ type: 'EDIT_HABIT', payload: { id, name, color, icon } });
    showToast(`"${name}" updated ✨`);
  };

  const deleteHabit = (id) => {
    const habit = habits.find(h => h.id === id);
    dispatch({ type: 'DELETE_HABIT', payload: id });
    if (selectedHabitId === id) setSelectedHabitId(null);
    showToast(`"${habit?.name}" deleted`, 'warning');
  };

  const toggleCompletion = (habitId, date) => {
    dispatch({ type: 'TOGGLE_COMPLETION', payload: { habitId, date } });
  };

  const selectedHabit = habits.find(h => h.id === selectedHabitId) || null;

  const exportCSV = () => {
    if (habits.length === 0) {
      showToast('No habits to export', 'warning');
      return;
    }
    const rows = [['Date', 'Habit', 'Icon', 'Completed']];
    habits.forEach(habit => {
      const allDates = Object.keys(habit.completions).sort();
      if (allDates.length === 0) {
        rows.push([formatDate(new Date()), habit.name, habit.icon, 'No']);
      } else {
        allDates.forEach(date => {
          rows.push([date, habit.name, habit.icon, habit.completions[date] ? 'Yes' : 'No']);
        });
      }
    });
    const csv = rows.map(r => r.map(c => `"${c}"`).join(',')).join('\n');
    downloadFile(csv, 'habits-export.csv', 'text/csv');
    showToast('Exported as CSV 📄');
  };

  const exportJSON = () => {
    if (habits.length === 0) {
      showToast('No habits to export', 'warning');
      return;
    }
    const json = JSON.stringify(habits, null, 2);
    downloadFile(json, 'habits-export.json', 'application/json');
    showToast('Exported as JSON 📦');
  };

  const downloadFile = (content, filename, type) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const value = {
    habits,
    hydrated,
    selectedHabitId,
    selectedHabit,
    setSelectedHabitId,
    addHabit,
    editHabit,
    deleteHabit,
    toggleCompletion,
    exportCSV,
    exportJSON,
    toast,
    setToast,
    showToast,
    formatDate,
    getStreak,
    getBestStreak,
    getCompletionRate,
    getWeeklyData,
    HABIT_COLORS,
    HABIT_ICONS,
  };

  return (
    <HabitContext.Provider value={value}>
      {children}
    </HabitContext.Provider>
  );
}

export function useHabits() {
  const context = useContext(HabitContext);
  if (!context) throw new Error('useHabits must be used within a HabitProvider');
  return context;
}
