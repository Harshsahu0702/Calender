import { useEffect, useRef, useMemo } from 'react';
import { gsap } from 'gsap';
import styles from './HeroImage.module.css';
import { MONTH_NAMES, MONTHLY_QUOTES } from '../../utils/calendarUtils';

export default function HeroImage({ year, month, imageSrc }) {
  const containerRef = useRef(null);
  const imgRef = useRef(null);
  const titleRef = useRef(null);
  const quoteRef = useRef(null);
  const ringsRef = useRef(null);
  const shadowRef = useRef(null);

  const monthlyQuote = useMemo(() => MONTHLY_QUOTES[month], [month]);

  // Initial load animation
  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

    tl.fromTo(containerRef.current,
      { opacity: 0, y: -40, rotateX: -15 },
      { opacity: 1, y: 0, rotateX: 0, duration: 1.5 },
    )
    .fromTo(ringsRef.current,
      { opacity: 0, y: -30, scaleY: 0.5 },
      { opacity: 1, y: 0, scaleY: 1, duration: 0.8 },
      '-=1',
    )
    .fromTo(imgRef.current,
      { scale: 1.25, filter: 'blur(10px) brightness(0.5)' },
      { scale: 1, filter: 'blur(0px) brightness(1)', duration: 1.8 },
      '-=1.2',
    )
    .fromTo(quoteRef.current,
      { opacity: 0, x: -50, filter: 'blur(10px)' },
      { opacity: 0.7, x: 0, filter: 'blur(0px)', duration: 1.2 },
      '-=1',
    )
    .fromTo(titleRef.current,
      { opacity: 0, x: 40, skewX: -20 },
      { opacity: 1, x: 0, skewX: 0, duration: 1, ease: 'power4.out' },
      '-=0.8',
    );

    // subtle float for the title only
    gsap.to(titleRef.current, {
      y: -8,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    return () => tl.kill();
  }, []);

  // Subtle parallax on mouse move
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleMouseMove = (e) => {
      const rect = el.getBoundingClientRect();
      const cx = (e.clientX - rect.left) / rect.width - 0.5;
      const cy = (e.clientY - rect.top) / rect.height - 0.5;

      gsap.to(imgRef.current, {
        x: cx * 30,
        y: cy * 20,
        rotateY: cx * 5,
        rotateX: -cy * 5,
        duration: 1,
        ease: 'power2.out',
      });

      gsap.to(titleRef.current, {
        x: -cx * 15,
        y: -cy * 10,
        rotateY: -cx * 10,
        duration: 0.8,
        ease: 'power2.out',
      });
    };

    const handleMouseLeave = () => {
      gsap.to([imgRef.current, titleRef.current], {
        x: 0, y: 0, rotateX: 0, rotateY: 0,
        duration: 1.5,
        ease: 'elastic.out(1, 0.4)',
      });
    };


    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div className={styles.wrapper}>
      {/* Binding rings */}
      <div ref={ringsRef} className={styles.rings}>
        {Array.from({ length: 14 }).map((_, i) => (
          <div key={i} className={styles.ring} />
        ))}
      </div>

      <div ref={containerRef} className={styles.container}>
        <div className={styles.imgWrapper}>
          <img
            ref={imgRef}
            src={imageSrc}
            alt={`${MONTH_NAMES[month]} ${year}`}
            className={styles.img}
            draggable={false}
          />
          <div className={styles.overlay} />
          <div className={styles.titleGlow} />
          
          {/* Quote placed inside hero on bottom left */}
          <div ref={quoteRef} className={styles.quoteOverlay}>
            <span className={styles.quoteContent}>
              "{monthlyQuote}"
            </span>
          </div>

          <div className={styles.diagonalDecor} />
        </div>

        <div className={styles.titleBlock} ref={titleRef}>
          <span className={styles.year}>{year}</span>
          <h1 className={styles.monthName}>
            {MONTH_NAMES[month]}
          </h1>
        </div>
      </div>

      <div ref={shadowRef} className={styles.pageShadow} />
    </div>
  );
}


