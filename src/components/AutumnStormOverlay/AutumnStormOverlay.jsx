import React, { useEffect, useRef } from 'react';

/**
 * Cinematic "Minimal Wind" Autumn Storm (White BG Optimized)
 * Updates:
 * 1. Quantity Reduction: Significantly fewer leaves and wind ribbons for a cleaner look.
 * 2. Slowdown: Reduced speed multipliers and base velocities for a gentler flow.
 * 3. Visibility: Maintained high contrast for white background compatibility.
 * 4. User Request: "iska sirf wind wala iffect laga do". Leaves exist but minimal.
 */

const AutumnStormOverlay = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let time = 0;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Natural Wind Gust Generator - Slowed down frequency and strength
    const getWindStrength = (t) => {
      // Lower base strength (0.4) and lower variance for a "slow" feel
      return 0.4 + Math.sin(t * 0.008) * 0.2 + Math.sin(t * 0.004) * 0.1;
    };

    class SpeedLine {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.len = Math.random() * 80 + 40;
        // Increased base speed
        this.speed = Math.random() * 15 + 15;
        this.opacity = Math.random() * 0.2 + 0.1; // Increased opacity
      }

      update(windStrength) {
        this.x += this.speed * windStrength;
        if (this.x > canvas.width) {
          this.x = -this.len;
          this.y = Math.random() * canvas.height;
        }
      }

      draw() {
        ctx.strokeStyle = `rgba(148, 163, 184, ${this.opacity})`;
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x + this.len, this.y);
        ctx.stroke();
      }
    }

    class BreezeWisp {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.len = Math.random() * 300 + 300; 
        // Slower movement for wisps
        this.speed = Math.random() * 6 + 8;
        this.opacity = 0;
        this.maxOpacity = Math.random() * 0.3 + 0.15; // increased opacity max 
        this.phase = 'fadein';
        this.offset = Math.random() * 1000;
      }

      update(windStrength) {
        this.x += this.speed * windStrength;
        
        if (this.phase === 'fadein') {
          this.opacity += 0.002;
          if (this.opacity >= this.maxOpacity) this.phase = 'fadeout';
        } else {
          this.opacity -= 0.001;
        }

        if (this.x > canvas.width || this.opacity <= 0) {
          this.reset();
          this.x = -this.len;
        }
      }

      draw() {
        ctx.save();
        const gradient = ctx.createLinearGradient(this.x, this.y, this.x + this.len, this.y);
        gradient.addColorStop(0, `rgba(148, 163, 184, 0)`);
        gradient.addColorStop(0.5, `rgba(148, 163, 184, ${this.opacity})`);
        gradient.addColorStop(1, `rgba(148, 163, 184, 0)`);

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2.5; // Increased line width
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        
        for (let i = 0; i <= this.len; i += 30) {
            const dx = this.x + i;
            const dy = this.y + Math.sin((dx + this.offset) * 0.004) * 20;
            ctx.lineTo(dx, dy);
        }
        ctx.stroke();
        ctx.restore();
      }
    }

    class Leaf {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * (canvas.width + 500) - 250;
        this.y = Math.random() * canvas.height;
        this.z = Math.random() * 1.2 + 0.8;
        this.baseSize = (Math.random() * 10 + 12) * this.z;
        this.speedX = (Math.random() * 2 + 3) * this.z;
        this.speedY = Math.random() * 1.2 - 0.6;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = (Math.random() * 3 + 1) * (Math.random() > 0.5 ? 1 : -1);
        this.flip = Math.random() * Math.PI;
        this.flipSpeed = Math.random() * 0.08 + 0.02;
        this.oscillation = Math.random() * Math.PI * 2;
        this.oscillationSpeed = Math.random() * 0.02 + 0.01;

        const colors = [
          { main: '#b33939', dark: '#801c1c' },
          { main: '#d35400', dark: '#a04000' },
          { main: '#cc8e35', dark: '#966723' },
          { main: '#873600', dark: '#5e2600' },
          { main: '#f1c40f', dark: '#c29d0b' }
        ];
        this.palette = colors[Math.floor(Math.random() * colors.length)];
      }

      update(windStrength) {
        this.x += this.speedX * windStrength;
        this.y += (this.speedY + Math.sin(this.oscillation) * 1.5) * windStrength;
        this.rotation += this.rotationSpeed * windStrength;
        this.flip += this.flipSpeed * windStrength;
        this.oscillation += this.oscillationSpeed * windStrength;

        if (this.x > canvas.width + 100) {
          this.x = -100;
          this.y = Math.random() * canvas.height;
        }
      }

      draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        const flipScale = Math.sin(this.flip);
        ctx.scale(flipScale, 1);

        const s = this.baseSize;
        ctx.fillStyle = this.palette.main;
        ctx.globalAlpha = 0.8;

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(s * 0.3, -s * 0.4, s * 0.7, -s * 0.4, s, 0);
        ctx.bezierCurveTo(s * 0.7, s * 0.4, s * 0.3, s * 0.4, 0, 0);
        ctx.fill();

        ctx.strokeStyle = this.palette.dark;
        ctx.lineWidth = 0.5;
        ctx.globalAlpha = 0.15;
        ctx.stroke();

        ctx.restore();
      }
    }

    const leaves = Array.from({ length: 12 }, () => new Leaf());
    const breezes = Array.from({ length: 10 }, () => new BreezeWisp());
    const speeds = Array.from({ length: 18 }, () => new SpeedLine());

    const animate = () => {
      time++;
      const windStrength = getWindStrength(time);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      speeds.forEach(s => {
        s.update(windStrength);
        s.draw();
      });

      breezes.forEach(b => {
        b.update(windStrength);
        b.draw();
      });

      leaves.forEach(l => {
        l.update(windStrength);
        l.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1, /* rendered inside ambientBackground over marquee */
        background: 'transparent'
      }}
    />
  );
};

export default AutumnStormOverlay;
