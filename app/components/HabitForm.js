'use client';

import { useState, useEffect } from 'react';
import { useHabits } from '../context/HabitContext';
import styles from './HabitForm.module.css';

export default function HabitForm({ onClose, editHabitData = null }) {
  const { addHabit, editHabit, HABIT_COLORS, HABIT_ICONS } = useHabits();

  const [name, setName] = useState('');
  const [selectedColor, setSelectedColor] = useState(HABIT_COLORS[7].value);
  const [selectedIcon, setSelectedIcon] = useState(HABIT_ICONS[0]);

  useEffect(() => {
    if (editHabitData) {
      setName(editHabitData.name);
      setSelectedColor(editHabitData.color);
      setSelectedIcon(editHabitData.icon);
    }
  }, [editHabitData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (editHabitData) {
      editHabit(editHabitData.id, name.trim(), selectedColor, selectedIcon);
    } else {
      addHabit(name.trim(), selectedColor, selectedIcon);
    }
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className={styles.header}>
          <h2 className={styles.title}>
            {editHabitData ? 'Edit Habit' : 'New Habit'}
          </h2>
          <button className="btn btn-icon btn-ghost" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Preview */}
          <div className={styles.preview}>
            <div className={styles.previewCard} style={{ borderColor: selectedColor + '40' }}>
              <span className={styles.previewIcon}>{selectedIcon}</span>
              <span className={styles.previewName} style={{ color: selectedColor }}>
                {name || 'Habit Name'}
              </span>
            </div>
          </div>

          {/* Name */}
          <div className="form-group">
            <label className="form-label">Habit Name</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g., Morning Meditation"
              value={name}
              onChange={e => setName(e.target.value)}
              autoFocus
              maxLength={40}
              id="habit-name-input"
            />
          </div>

          {/* Icon */}
          <div className="form-group">
            <label className="form-label">Icon</label>
            <div className={styles.iconGrid}>
              {HABIT_ICONS.map(icon => (
                <button
                  key={icon}
                  type="button"
                  className={`${styles.iconBtn} ${selectedIcon === icon ? styles.iconSelected : ''}`}
                  onClick={() => setSelectedIcon(icon)}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Color */}
          <div className="form-group">
            <label className="form-label">Color</label>
            <div className={styles.colorGrid}>
              {HABIT_COLORS.map(c => (
                <button
                  key={c.value}
                  type="button"
                  className={`${styles.colorBtn} ${selectedColor === c.value ? styles.colorSelected : ''}`}
                  style={{ '--dot-color': c.value }}
                  onClick={() => setSelectedColor(c.value)}
                  title={c.name}
                >
                  <span className={styles.colorDot} />
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className={styles.actions}>
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={!name.trim()} id="habit-submit-btn">
              {editHabitData ? 'Save Changes' : 'Create Habit'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
