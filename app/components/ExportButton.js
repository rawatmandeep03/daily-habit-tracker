'use client';

import { useState, useRef, useEffect } from 'react';
import { useHabits } from '../context/HabitContext';
import styles from './ExportButton.module.css';

export default function ExportButton() {
  const { exportCSV, exportJSON } = useHabits();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={styles.wrapper} ref={ref}>
      <button
        className="btn btn-ghost"
        onClick={() => setOpen(!open)}
        id="export-btn"
      >
        <span className={styles.icon}>↗</span>
        Export
      </button>
      {open && (
        <div className={styles.dropdown}>
          <button
            className={styles.option}
            onClick={() => { exportCSV(); setOpen(false); }}
            id="export-csv-btn"
          >
            <span className={styles.optionIcon}>📄</span>
            <div className={styles.optionInfo}>
              <span className={styles.optionTitle}>Export as CSV</span>
              <span className={styles.optionDesc}>Spreadsheet compatible format</span>
            </div>
          </button>
          <button
            className={styles.option}
            onClick={() => { exportJSON(); setOpen(false); }}
            id="export-json-btn"
          >
            <span className={styles.optionIcon}>📦</span>
            <div className={styles.optionInfo}>
              <span className={styles.optionTitle}>Export as JSON</span>
              <span className={styles.optionDesc}>Full data backup</span>
            </div>
          </button>
        </div>
      )}
    </div>
  );
}
