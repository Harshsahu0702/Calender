import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import styles from './CalendarGrid.module.css';
import DayCell from '../DayCell/DayCell';
import { getCalendarDays, DAY_NAMES } from '../../utils/calendarUtils';

export default function CalendarGrid({
  year,
  month,
  isStart,
  isEnd,
  isInRange,
  onDayClick,
  onDayMouseDown,
  onDayMouseEnter,
  onDayMouseUp,
}) {
  const gridRef = useRef(null);
  const prevMonth = useRef(month);
  const days = getCalendarDays(year, month);

  // Smooth page-flip animation on month change
  useEffect(() => {
    if (!gridRef.current) return;
    const direction = month > prevMonth.current || (prevMonth.current === 11 && month === 0) ? 1 : -1;
    // Adjust for year wrap
    const adjustedDirection = (() => {
      if (month === 0 && prevMonth.current === 11) return 1;
      if (month === 11 && prevMonth.current === 0) return -1;
      return month > prevMonth.current ? 1 : -1;
    })();

    const cells = gridRef.current.querySelectorAll('[data-day]');

    gsap.fromTo(gridRef.current,
      {
        rotateX: adjustedDirection > 0 ? -12 : 12,
        opacity: 0,
        y: adjustedDirection > 0 ? 30 : -30,
      },
      {
        rotateX: 0,
        opacity: 1,
        y: 0,
        duration: 0.55,
        ease: 'expo.out',
      },
    );

    gsap.fromTo(cells,
      { opacity: 0, y: adjustedDirection > 0 ? 15 : -15 },
      {
        opacity: 1,
        y: 0,
        duration: 0.4,
        stagger: 0.01,
        ease: 'power3.out',
        delay: 0.05,
      },
    );

    prevMonth.current = month;
  }, [month, year]);

  return (
    <div className={styles.wrapper}>
      {/* Day names header */}
      <div className={styles.dayNames}>
        {DAY_NAMES.map((d) => (
          <div key={d} className={`${styles.dayName} ${d === 'Sat' || d === 'Sun' ? styles.weekend : ''}`}>
            {d}
          </div>
        ))}
      </div>

      {/* Grid */}
      <div
        ref={gridRef}
        className={styles.grid}
        style={{ perspective: '800px' }}
        onMouseLeave={() => onDayMouseUp && onDayMouseUp()}
      >
        {days.map(({ date, isCurrentMonth }, idx) => (
          <DayCell
            key={`${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`}
            date={date}
            isCurrentMonth={isCurrentMonth}
            isStart={isStart(date)}
            isEnd={isEnd(date)}
            isInRange={isInRange(date)}
            data-day={idx}
            onClick={onDayClick}
            onMouseDown={onDayMouseDown}
            onMouseEnter={onDayMouseEnter}
            onMouseUp={onDayMouseUp}
          />
        ))}
      </div>
    </div>
  );
}
