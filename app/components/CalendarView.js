'use client';

import { useState } from 'react';
import { useHabits } from '../context/HabitContext';
import styles from './CalendarView.module.css';

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export default function CalendarView() {
  const { habits, selectedHabitId, selectedHabit, toggleCompletion, formatDate, setSelectedHabitId } = useHabits();
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayStr = formatDate(new Date());

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));
  const goToday = () => setCurrentDate(new Date());

  // Build calendar grid
  const cells = [];
  // Previous month padding
  const prevMonthDays = new Date(year, month, 0).getDate();
  for (let i = firstDay - 1; i >= 0; i--) {
    cells.push({ day: prevMonthDays - i, isCurrentMonth: false, date: null });
  }
  // Current month days
  for (let d = 1; d <= daysInMonth; d++) {
    const date = formatDate(new Date(year, month, d));
    cells.push({ day: d, isCurrentMonth: true, date });
  }
  // Next month padding
  const remaining = 42 - cells.length;
  for (let i = 1; i <= remaining; i++) {
    cells.push({ day: i, isCurrentMonth: false, date: null });
  }

  // Get habit completions for a date
  const getCompletionsForDate = (dateStr) => {
    if (!dateStr) return [];
    if (selectedHabit) {
      return selectedHabit.completions[dateStr] ? [selectedHabit] : [];
    }
    return habits.filter(h => h.completions[dateStr]);
  };

  // Handle day click
  const handleDayClick = (dateStr) => {
    if (!dateStr) return;
    if (selectedHabit) {
      toggleCompletion(selectedHabit.id, dateStr);
    }
  };

  const isToday = (dateStr) => dateStr === todayStr;
  const isFuture = (dateStr) => dateStr && dateStr > todayStr;

  return (
    <div className={`${styles.container} glass-card`}>
      {/* Calendar Header */}
      <div className={styles.header}>
        <div className={styles.monthNav}>
          <button className="btn btn-icon btn-ghost" onClick={prevMonth} aria-label="Previous month">
            ‹
          </button>
          <h2 className={styles.monthTitle}>
            {MONTH_NAMES[month]} <span className={styles.year}>{year}</span>
          </h2>
          <button className="btn btn-icon btn-ghost" onClick={nextMonth} aria-label="Next month">
            ›
          </button>
        </div>
        <button className="btn btn-ghost" onClick={goToday} style={{ fontSize: '0.75rem' }}>
          Today
        </button>
      </div>

      {/* Selected habit indicator */}
      {selectedHabit && (
        <div className={styles.selectedBanner} style={{ '--habit-color': selectedHabit.color }}>
          <span>{selectedHabit.icon} Tracking: <strong>{selectedHabit.name}</strong></span>
          <button className={styles.clearBtn} onClick={() => setSelectedHabitId(null)}>✕ Clear</button>
        </div>
      )}

      {!selectedHabit && habits.length > 0 && (
        <div className={styles.hint}>
          💡 Select a habit from the sidebar to toggle completions on the calendar
        </div>
      )}

      {/* Day headers */}
      <div className={styles.dayHeaders}>
        {DAYS_OF_WEEK.map(day => (
          <div key={day} className={styles.dayHeader}>{day}</div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className={styles.grid}>
        {cells.map((cell, i) => {
          const completions = getCompletionsForDate(cell.date);
          const isActive = cell.isCurrentMonth;
          const today = isToday(cell.date);
          const future = isFuture(cell.date);

          return (
            <div
              key={i}
              className={`
                ${styles.cell}
                ${!isActive ? styles.inactive : ''}
                ${today ? styles.today : ''}
                ${future ? styles.future : ''}
                ${selectedHabit && isActive && !future ? styles.clickable : ''}
                ${completions.length > 0 ? styles.hasCompletions : ''}
              `}
              onClick={() => isActive && !future && handleDayClick(cell.date)}
            >
              <span className={`${styles.dayNumber} ${today ? styles.todayNumber : ''}`}>
                {cell.day}
              </span>
              {completions.length > 0 && (
                <div className={styles.dots}>
                  {completions.slice(0, 4).map((h, j) => (
                    <span
                      key={j}
                      className={styles.dot}
                      style={{ background: h.color }}
                      title={h.name}
                    />
                  ))}
                  {completions.length > 4 && (
                    <span className={styles.moreCount}>+{completions.length - 4}</span>
                  )}
                </div>
              )}
              {selectedHabit && completions.length > 0 && (
                <div className={styles.checkMark} style={{ color: selectedHabit.color }}>
                  ✓
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      {!selectedHabit && habits.length > 0 && (
        <div className={styles.legend}>
          {habits.map(h => (
            <div
              key={h.id}
              className={styles.legendItem}
              onClick={() => setSelectedHabitId(h.id)}
            >
              <span className={styles.legendDot} style={{ background: h.color }} />
              <span className={styles.legendLabel}>{h.icon} {h.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
