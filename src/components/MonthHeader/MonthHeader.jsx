import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import styles from './MonthHeader.module.css';
import { MONTH_NAMES } from '../../utils/calendarUtils';

export default function MonthHeader({ year, month, onPrev, onNext }) {
  const prevBtnRef = useRef(null);
  const nextBtnRef = useRef(null);
  const labelRef = useRef(null);

  // Flip animation on month change
  useEffect(() => {
    if (!labelRef.current) return;
    const tl = gsap.timeline();
    tl.fromTo(labelRef.current,
      { rotateX: -90, opacity: 0, transformOrigin: 'top center' },
      { rotateX: 0, opacity: 1, duration: 0.45, ease: 'back.out(2)' },
    );
    return () => tl.kill();
  }, [month, year]);

  const handlePrevClick = () => {
    gsap.fromTo(prevBtnRef.current,
      { scale: 0.85 },
      { scale: 1, duration: 0.3, ease: 'elastic.out(2, 0.5)' },
    );
    onPrev();
  };

  const handleNextClick = () => {
    gsap.fromTo(nextBtnRef.current,
      { scale: 0.85 },
      { scale: 1, duration: 0.3, ease: 'elastic.out(2, 0.5)' },
    );
    onNext();
  };

  return (
    <div className={styles.header}>
      <button
        ref={prevBtnRef}
        className={styles.navBtn}
        onClick={handlePrevClick}
        aria-label="Previous month"
        title="Previous month"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>

      <div className={styles.labelWrapper} style={{ perspective: '800px' }}>
        <div ref={labelRef} className={styles.label}>
          <span className={styles.monthText}>{MONTH_NAMES[month]}</span>
          <span className={styles.yearText}>{year}</span>
        </div>
      </div>

      <button
        ref={nextBtnRef}
        className={styles.navBtn}
        onClick={handleNextClick}
        aria-label="Next month"
        title="Next month"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>
    </div>
  );
}
