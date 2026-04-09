import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import styles from './NotesPanel.module.css';
import { formatShortRange } from '../../utils/calendarUtils';

export default function NotesPanel({ startDate, endDate, currentNote, onSaveNote }) {
  const panelRef = useRef(null);
  const headerRef = useRef(null);
  const textareaRef = useRef(null);
  const saveRef = useRef(null);
  const [localNote, setLocalNote] = useState(currentNote || '');
  const [saved, setSaved] = useState(false);
  const isVisible = !!startDate;

  // Sync note when selection changes
  useEffect(() => {
    setLocalNote(currentNote || '');
    setSaved(false);
  }, [currentNote, startDate, endDate]);

  // Slide-in animation
  useEffect(() => {
    if (!panelRef.current) return;
    if (isVisible) {
      gsap.fromTo(panelRef.current,
        { opacity: 0, x: 30, scale: 0.97 },
        { opacity: 1, x: 0, scale: 1, duration: 0.5, ease: 'expo.out' },
      );
      gsap.fromTo(headerRef.current,
        { opacity: 0, y: -8 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out', delay: 0.1 },
      );
    } else {
      gsap.to(panelRef.current, {
        opacity: 0,
        x: 20,
        scale: 0.97,
        duration: 0.3,
        ease: 'power2.in',
      });
    }
  }, [isVisible]);

  const handleSave = () => {
    onSaveNote(localNote);
    setSaved(true);

    // Button animation
    gsap.fromTo(saveRef.current,
      { scale: 0.9 },
      { scale: 1, duration: 0.4, ease: 'elastic.out(2, 0.5)' },
    );

    setTimeout(() => setSaved(false), 2000);
  };

  const handleKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
      e.preventDefault();
      handleSave();
    }
  };

  const rangeLabel = formatShortRange(startDate, endDate);

  return (
    <div ref={panelRef} className={styles.panel}>
      <div ref={headerRef} className={styles.header}>
        <div className={styles.headerIcon}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
            <polyline points="10 9 9 9 8 9" />
          </svg>
        </div>
        <span className={styles.headerTitle}>Notes</span>
        {rangeLabel && (
          <span className={styles.rangeLabel}>{rangeLabel}</span>
        )}
      </div>


      {isVisible ? (
        <>
          <textarea
            ref={textareaRef}
            className={styles.textarea}
            value={localNote}
            onChange={(e) => setLocalNote(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Add notes for selected date range..."
            rows={8}
            aria-label="Notes for selected date range"
          />

          <div className={styles.footer}>
            <span className={styles.hint}></span>
            <button
              ref={saveRef}
              className={`${styles.saveBtn} ${saved ? styles.saved : ''}`}
              onClick={handleSave}
            >
              {saved ? (
                <>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Saved!
                </>
              ) : (
                <>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                    <polyline points="17 21 17 13 7 13 7 21" />
                    <polyline points="7 3 7 8 15 8" />
                  </svg>
                  Save Note
                </>
              )}
            </button>
          </div>
        </>
      ) : (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>📅</div>
          <p>Select a date or range to add notes</p>
          <p className={styles.emptyHint}>Click a day to start, then click another to set a range</p>
        </div>
      )}
    </div>
  );
}
