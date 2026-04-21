'use client';

import { useState } from 'react';
import { useHabits } from '../context/HabitContext';
import HabitForm from './HabitForm';
import styles from './HabitList.module.css';

export default function HabitList() {
  const {
    habits,
    selectedHabitId,
    setSelectedHabitId,
    deleteHabit,
    getStreak,
    formatDate,
    toggleCompletion,
  } = useHabits();

  const [showForm, setShowForm] = useState(false);
  const [editHabit, setEditHabit] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const today = formatDate(new Date());

  const handleEdit = (habit) => {
    setEditHabit(habit);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (confirmDelete === id) {
      deleteHabit(id);
      setConfirmDelete(null);
    } else {
      setConfirmDelete(id);
      setTimeout(() => setConfirmDelete(null), 3000);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>My Habits</h2>
        <button
          className="btn btn-primary"
          onClick={() => { setEditHabit(null); setShowForm(true); }}
          id="add-habit-btn"
        >
          <span>+</span> Add
        </button>
      </div>

      <div className={styles.list}>
        {habits.length === 0 ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>🎯</span>
            <p className={styles.emptyText}>No habits yet</p>
            <p className={styles.emptySubtext}>Create your first habit to start tracking!</p>
          </div>
        ) : (
          habits.map(habit => {
            const streak = getStreak(habit);
            const isCompleted = !!habit.completions[today];
            const isSelected = selectedHabitId === habit.id;

            return (
              <div
                key={habit.id}
                className={`${styles.habitCard} ${isSelected ? styles.selected : ''}`}
                onClick={() => setSelectedHabitId(isSelected ? null : habit.id)}
                style={{ '--habit-color': habit.color }}
              >
                <div className={styles.habitMain}>
                  <button
                    className={`${styles.checkBtn} ${isCompleted ? styles.checked : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleCompletion(habit.id, today);
                    }}
                    aria-label={`Toggle ${habit.name}`}
                  >
                    {isCompleted ? '✓' : ''}
                  </button>
                  <div className={styles.habitInfo}>
                    <div className={styles.habitNameRow}>
                      <span className={styles.habitIcon}>{habit.icon}</span>
                      <span className={`${styles.habitName} ${isCompleted ? styles.completed : ''}`}>
                        {habit.name}
                      </span>
                    </div>
                    {streak > 0 && (
                      <span className={styles.streak}>🔥 {streak} day{streak !== 1 ? 's' : ''}</span>
                    )}
                  </div>
                </div>
                <div className={styles.habitActions}>
                  <button
                    className={`${styles.actionBtn}`}
                    onClick={(e) => { e.stopPropagation(); handleEdit(habit); }}
                    title="Edit"
                  >
                    ✏️
                  </button>
                  <button
                    className={`${styles.actionBtn} ${confirmDelete === habit.id ? styles.deleteConfirm : ''}`}
                    onClick={(e) => { e.stopPropagation(); handleDelete(habit.id); }}
                    title={confirmDelete === habit.id ? 'Click again to confirm' : 'Delete'}
                  >
                    {confirmDelete === habit.id ? '⚠️' : '🗑️'}
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {showForm && (
        <HabitForm 
          onClose={() => { setShowForm(false); setEditHabit(null); }}
          editHabitData={editHabit}
        />
      )}
    </div>
  );
}
