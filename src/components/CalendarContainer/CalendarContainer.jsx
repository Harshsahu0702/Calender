import { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import styles from './CalendarContainer.module.css';
import HeroImage from '../HeroImage/HeroImage';
import MonthHeader from '../MonthHeader/MonthHeader';
import CalendarGrid from '../CalendarGrid/CalendarGrid';
import NotesPanel from '../NotesPanel/NotesPanel';
import { useDateRange } from '../../hooks/useDateRange';
import { HERO_IMAGES } from '../../utils/calendarUtils';
import AutumnStormOverlay from '../AutumnStormOverlay/AutumnStormOverlay';

export default function CalendarContainer() {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());

  const containerRef = useRef(null);
  const calendarCardRef = useRef(null);
  const touchStartX = useRef(null);
  const flipPendingRef = useRef(false);
  const hasMountedRef = useRef(false);

  const {
    startDate, endDate,
    handleDayClick, handleDragStart, handleDragEnter, handleDragEnd,
    isInRange, isStart, isEnd,
    getCurrentNote, saveCurrentNote, clearSelection,
  } = useDateRange();

  // ── Initial entrance ─────────────────────────────────────────────────────
  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.fromTo(containerRef.current, { opacity: 0 }, { opacity: 1, duration: 0.4 })
      .fromTo(calendarCardRef.current,
        { y: 50, opacity: 0, scale: 0.97 },
        { y: 0, opacity: 1, scale: 1, duration: 0.9 }, '-=0.2')
      .call(() => { hasMountedRef.current = true; });
    return () => tl.kill();
  }, []);

  const goToPrevMonth = useCallback(() => {
    setMonth(m => { if (m === 0) { setYear(y => y - 1); return 11; } return m - 1; });
  }, []);

  const goToNextMonth = useCallback(() => {
    setMonth(m => { if (m === 11) { setYear(y => y + 1); return 0; } return m + 1; });
  }, []);

  // ── PHYSICAL PAGE FOLD (Directional) ────────────────────────────────────
  const handlePageFlip = useCallback((direction) => {
    if (flipPendingRef.current) return;
    const card = calendarCardRef.current;
    const container = containerRef.current;
    if (!card || !container) return;

    flipPendingRef.current = true;

    // --- Clone old page to maintain visual continuity ---
    const clone = card.cloneNode(true);
    const rect = card.getBoundingClientRect();
    const cRect = container.getBoundingClientRect();

    Object.assign(clone.style, {
      position: 'absolute',
      top: `${rect.top - cRect.top}px`,
      left: `${rect.left - cRect.left}px`,
      width: `${rect.width}px`,
      height: `${rect.height}px`,
      margin: '0',
      zIndex: direction === 'next' ? '200' : '100',
      pointerEvents: 'none',
      transformOrigin: '50% 0%',
      transformStyle: 'preserve-3d',
      backfaceVisibility: 'hidden',
      borderRadius: '12px',
      willChange: 'transform, filter',
    });

    container.style.perspective = '1600px';
    container.appendChild(clone);

    if (direction === 'next') {
      // NEXT: Page lifts from bottom towards viewer and flips over top hinge
      container.style.perspectiveOrigin = '50% -20%';
      goToNextMonth();

      gsap.to(clone, {
        rotateX: 180,
        duration: 1.8,
        ease: 'power2.inOut',
        onUpdate() {
          const p = this.progress();
          const shadow = Math.sin(p * Math.PI);
          clone.style.filter = `brightness(${1 - shadow * 0.4}) drop-shadow(0 ${(1 - shadow) * 20}px 30px rgba(0,0,0,.15))`;
        },
        onComplete() {
          clone.remove();
          container.style.perspective = '';
          flipPendingRef.current = false;
        },
      });
    } else {
      // PREV: New page flips down from the back to cover the current one
      container.style.perspectiveOrigin = '50% -10%';
      goToPrevMonth();

      gsap.fromTo(card,
        { rotateX: 180, zIndex: 300 },
        {
          rotateX: 0,
          duration: 1.8,
          ease: 'power2.inOut',
          onUpdate() {
            const p = this.progress();
            const shadow = Math.sin(p * Math.PI);
            card.style.filter = `brightness(${1 - shadow * 0.4}) drop-shadow(0 ${(1 - shadow) * 20}px 30px rgba(0,0,0,.15))`;
          },
          onComplete() {
            clone.remove();
            container.style.perspective = '';
            card.style.filter = '';
            card.style.zIndex = '';
            flipPendingRef.current = false;
          }
        }
      );
    }
  }, [goToNextMonth, goToPrevMonth]);


  // ── Keyboard navigation ───────────────────────────────────────────────────
  useEffect(() => {
    const h = (e) => {
      if (e.target.tagName === 'TEXTAREA') return;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); handlePageFlip('prev'); }
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); handlePageFlip('next'); }
      if (e.key === 'Escape') clearSelection();
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [handlePageFlip, clearSelection]);

  // ── Touch swipe ───────────────────────────────────────────────────────────
  const onTouchStart = (e) => { touchStartX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 50) dx > 0 ? handlePageFlip('prev') : handlePageFlip('next');
    touchStartX.current = null;
  };

  // ── Global pointerup for date-drag ──────────────────────────────────────────
  useEffect(() => {
    const up = (e) => {
      if (e.pointerType === 'mouse') handleDragEnd();
    };
    window.addEventListener('pointerup', up);
    return () => window.removeEventListener('pointerup', up);
  }, [handleDragEnd]);

  const heroImage = HERO_IMAGES[month] || HERO_IMAGES[0];
  const monthName = new Date(year, month).toLocaleString('en-US', { month: 'long' });

  return (
    <>
      {/* 🌟 Premium Ambient Aurora && Massive Outline Watermark 🌟 */}
      <div className={styles.ambientBackground} key={`ambient-${year}-${month}`}>
        <div className={`${styles.blob} ${styles.blob1}`}></div>
        <div className={`${styles.blob} ${styles.blob2}`}></div>
        <div className={`${styles.blob} ${styles.blob3}`}></div>

        <div className={styles.marqueeContainer}>
          <div className={styles.marqueeTrackOutline}>
            <div className={styles.massiveTextGroup}>
              <span className={styles.massiveTextOutline}>{monthName}</span>
            </div>
          </div>
          <div className={styles.marqueeTrackSolid}>
            <div className={styles.massiveTextGroup}>
              <span className={styles.massiveTextYear}>{year}</span>
            </div>
          </div>
        </div>
        <AutumnStormOverlay />
      </div>

      <div ref={containerRef} className={styles.outer} style={{ position: 'relative', overflow: 'visible' }}>
        <div
          ref={calendarCardRef}
          className={styles.card}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <HeroImage key={`hero-${year}-${month}`} year={year} month={month} imageSrc={heroImage} />

          <MonthHeader
            year={year} month={month}
            onPrev={() => handlePageFlip('prev')}
            onNext={() => handlePageFlip('next')}
          />

          <div className={styles.body}>
            <div className={`${styles.notesCol} ${startDate ? styles.hasSelection : ''}`}>
              <NotesPanel
                startDate={startDate} endDate={endDate}
                currentNote={getCurrentNote()} onSaveNote={saveCurrentNote}
              />
            </div>

            <div className={styles.calendarCol}>
              <CalendarGrid
                key={`grid-${year}-${month}`}
                year={year} month={month}
                isStart={isStart} isEnd={isEnd} isInRange={isInRange}
                onDayClick={handleDayClick}
                onDayMouseDown={handleDragStart}
                onDayMouseEnter={handleDragEnter}
                onDayMouseUp={handleDragEnd}
              />
              {startDate && (
                <SelectionBar startDate={startDate} endDate={endDate} onClear={clearSelection} />
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}


function SelectionBar({ startDate, endDate, onClear }) {
  const barRef = useRef(null);


  useEffect(() => {
    gsap.fromTo(barRef.current,
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.35, ease: 'power3.out' },
    );
  }, [startDate, endDate]);

  const diffDays = endDate
    ? Math.round(Math.abs(endDate - startDate) / (1000 * 60 * 60 * 24)) + 1
    : 1;

  return (
    <div ref={barRef} className={styles.selBar}>
      <div className={styles.selInfo}>
        <span className={styles.selDot} style={{ background: '#6c63ff' }} />
        <span>{startDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
        {endDate && (
          <>
            <span className={styles.selArrow}>→</span>
            <span className={styles.selDot} style={{ background: '#ec4899' }} />
            <span>{endDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
          </>
        )}
        <span className={styles.selCount}>{diffDays} day{diffDays > 1 ? 's' : ''}</span>
      </div>
      <button className={styles.clearBtn} onClick={onClear} aria-label="Clear selection">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>
  );
}
