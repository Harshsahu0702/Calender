import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import styles from './DayCell.module.css';
import { isToday, formatFullDate } from '../../utils/calendarUtils';

export default function DayCell({
  date,
  isCurrentMonth,
  isStart,
  isEnd,
  isInRange,
  onMouseDown,
  onMouseEnter,
  onMouseUp,
  onClick,
}) {
  const cellRef = useRef(null);
  const dotRef = useRef(null);
  const today = isToday(date);
  const dayNum = date.getDate();
  const isWeekend = date.getDay() === 0 || date.getDay() === 6;

  // If not current month, render an empty slot to keep the grid structure
  if (!isCurrentMonth) {
    return <div className={styles.emptyCell} />;
  }

  // Today pulse animation
  useEffect(() => {
    if (today && dotRef.current) {
      gsap.fromTo(dotRef.current,
        { scale: 1, opacity: 0.2 },
        {
          scale: 1.5,
          opacity: 0,
          duration: 1.8,
          ease: 'power1.out',
          repeat: -1,
        },
      );
    }
  }, [today]);

  // Click micro-animation
  const handleClick = () => {
    gsap.fromTo(cellRef.current,
      { scale: 0.9 },
      { scale: 1, duration: 0.3, ease: 'back.out(2)' }
    );
    if (onClick) onClick(date);
  };

  const getClassNames = () => {
    const cls = [styles.cell];
    if (today) cls.push(styles.today);
    if (isStart) cls.push(styles.start);
    if (isEnd) cls.push(styles.end);
    if (isInRange && !isStart && !isEnd) cls.push(styles.inRange);
    if (isWeekend) cls.push(styles.weekend);
    return cls.join(' ');
  };

  return (
    <div
      ref={cellRef}
      className={getClassNames()}
      onPointerDown={(e) => {
        if (e.pointerType === 'mouse' && onMouseDown) onMouseDown(date);
      }}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse' && onMouseEnter) onMouseEnter(date);
      }}
      onPointerUp={(e) => {
        if (e.pointerType === 'mouse' && onMouseUp) onMouseUp();
      }}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      aria-label={formatFullDate(date)}
      aria-pressed={isStart || isEnd}
    >
      {/* highlighter stroke */}
      {(isInRange || isStart || isEnd) && (
        <div className={styles.highlighter} />
      )}

      {today && (
        <span ref={dotRef} className={styles.todayPulse} />
      )}

      <span className={styles.dayNumber}>{dayNum}</span>
    </div>
  );
}

