'use client';

import { useHabits } from '../context/HabitContext';
import styles from './StatsPanel.module.css';

export default function StatsPanel() {
  const { habits, selectedHabit, getStreak, getBestStreak, getCompletionRate, getWeeklyData, formatDate } = useHabits();

  if (habits.length === 0) {
    return (
      <div className={styles.container}>
        <h3 className={styles.sectionTitle}>Statistics</h3>
        <div className={styles.emptyState}>
          <span className={styles.emptyIcon}>📊</span>
          <p className={styles.emptyText}>Add habits to see stats</p>
        </div>
      </div>
    );
  }

  const habitToShow = selectedHabit || habits[0];
  const streak = getStreak(habitToShow);
  const bestStreak = getBestStreak(habitToShow);
  const rate = getCompletionRate(habitToShow);
  const weeklyData = getWeeklyData(habitToShow);
  const totalCompletions = Object.keys(habitToShow.completions).length;

  // Overall stats
  const todayKey = formatDate(new Date());
  const completedToday = habits.filter(h => h.completions[todayKey]).length;
  const overallRate = habits.length > 0
    ? Math.round(habits.reduce((sum, h) => sum + getCompletionRate(h), 0) / habits.length)
    : 0;

  return (
    <div className={styles.container}>
      {/* Overall Stats */}
      <h3 className={styles.sectionTitle}>Overview</h3>
      <div className={styles.overviewGrid}>
        <div className={styles.overviewCard}>
          <span className={styles.overviewValue}>{completedToday}/{habits.length}</span>
          <span className={styles.overviewLabel}>Today</span>
        </div>
        <div className={styles.overviewCard}>
          <span className={styles.overviewValue}>{overallRate}%</span>
          <span className={styles.overviewLabel}>Avg Rate</span>
        </div>
      </div>

      {/* Selected Habit Stats */}
      <div className={styles.habitBanner} style={{ '--habit-color': habitToShow.color }}>
        <span className={styles.habitIcon}>{habitToShow.icon}</span>
        <span className={styles.habitName}>{habitToShow.name}</span>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>🔥</div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>{streak}</span>
            <span className={styles.statLabel}>Current Streak</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>🏆</div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>{bestStreak}</span>
            <span className={styles.statLabel}>Best Streak</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>📈</div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>{rate}%</span>
            <span className={styles.statLabel}>30-Day Rate</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>✅</div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>{totalCompletions}</span>
            <span className={styles.statLabel}>Total Done</span>
          </div>
        </div>
      </div>

      {/* Weekly Bar Chart */}
      <h3 className={styles.sectionTitle}>This Week</h3>
      <div className={styles.weekChart}>
        {weeklyData.map((d, i) => (
          <div key={i} className={styles.weekDay}>
            <div className={styles.barContainer}>
              <div
                className={`${styles.bar} ${d.completed ? styles.barFilled : ''}`}
                style={{ background: d.completed ? habitToShow.color : '' }}
              />
            </div>
            <span className={`${styles.weekLabel} ${d.date === todayKey ? styles.todayLabel : ''}`}>
              {d.day}
            </span>
          </div>
        ))}
      </div>

      {/* Completion ring */}
      <div className={styles.ringSection}>
        <div className={styles.ring}>
          <svg viewBox="0 0 100 100" className={styles.ringSvg}>
            <circle
              cx="50" cy="50" r="42"
              fill="none"
              stroke="var(--bg-glass-strong)"
              strokeWidth="8"
            />
            <circle
              cx="50" cy="50" r="42"
              fill="none"
              stroke={habitToShow.color}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${rate * 2.64} ${264 - rate * 2.64}`}
              strokeDashoffset="66"
              className={styles.ringProgress}
            />
          </svg>
          <div className={styles.ringText}>
            <span className={styles.ringValue}>{rate}%</span>
            <span className={styles.ringLabel}>complete</span>
          </div>
        </div>
      </div>
    </div>
  );
}
