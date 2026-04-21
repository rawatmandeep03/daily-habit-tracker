'use client';

import { useHabits } from '../context/HabitContext';
import styles from './Header.module.css';

export default function Header() {
  const { habits, formatDate, getStreak } = useHabits();

  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const todayKey = formatDate(today);
  const completedToday = habits.filter(h => h.completions[todayKey]).length;
  const totalActive = habits.length;
  const totalStreaks = habits.reduce((sum, h) => sum + getStreak(h), 0);

  return (
    <header className={`${styles.header} glass-card`}>
      <div className={styles.left}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>✦</span>
          <h1 className={styles.title}>Habit Tracker</h1>
        </div>
        <p className={styles.date}>{dateStr}</p>
      </div>
      <div className={styles.stats}>
        <div className={styles.statItem}>
          <span className={styles.statValue}>{completedToday}</span>
          <span className={styles.statLabel}>Done Today</span>
        </div>
        <div className={styles.divider} />
        <div className={styles.statItem}>
          <span className={styles.statValue}>{totalActive}</span>
          <span className={styles.statLabel}>Active Habits</span>
        </div>
        <div className={styles.divider} />
        <div className={styles.statItem}>
          <span className={`${styles.statValue} ${styles.streakValue}`}>🔥 {totalStreaks}</span>
          <span className={styles.statLabel}>Total Streaks</span>
        </div>
      </div>
    </header>
  );
}
