'use client';

import { useHabits } from '../context/HabitContext';
import styles from './Toast.module.css';

export default function Toast() {
  const { toast } = useHabits();

  if (!toast) return null;

  return (
    <div className={`${styles.toast} ${toast.type === 'warning' ? styles.warning : styles.success}`}>
      <span className={styles.message}>{toast.message}</span>
    </div>
  );
}
