import { useEffect, useRef, useState } from 'react';
import { Star } from 'lucide-react';
import { testimonials } from '../data/content';

export function TestimonialsMarquee() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const isHoveredRef = useRef(false);
  const isMouseDraggingRef = useRef(false);
  const isTouchDraggingRef = useRef(false);
  const isPausedRef = useRef(false);

  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const startScrollLeftRef = useRef(0);
  const touchIntentRef = useRef<'undecided' | 'horizontal' | 'vertical'>('undecided');

  // Velocity tracking for smooth touch flick momentum (px/ms)
  const lastTouchXRef = useRef(0);
  const lastTouchTimeRef = useRef(0);
  const velocityRef = useRef(0);
  const isCoastingRef = useRef(false);

  const resumeTimerRef = useRef<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const clearResumeTimer = () => {
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
  };

  const scheduleResume = (delayMs: number) => {
    clearResumeTimer();
    resumeTimerRef.current = window.setTimeout(() => {
      if (!isHoveredRef.current && !isMouseDraggingRef.current && !isTouchDraggingRef.current) {
        isPausedRef.current = false;
      }
    }, delayMs);
  };

  // Helper to wrap scrollLeft seamlessly in both directions
  const applyWrappedScroll = (rawScroll: number) => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return rawScroll;

    const halfWidth = track.scrollWidth / 2;
    let next = rawScroll;
    if (halfWidth > 0) {
      while (next < 0) {
        startScrollLeftRef.current += halfWidth;
        next += halfWidth;
      }
      while (next >= halfWidth) {
        startScrollLeftRef.current -= halfWidth;
        next -= halfWidth;
      }
    }
    container.scrollLeft = next;
    return next;
  };

  // Main animation loop: handles auto-scroll marquee AND touch flick momentum
  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let lastTime = performance.now();
    let carry = 0;
    const speedPxPerSec = 34;

    const tick = (now: number) => {
      const dtMs = Math.min(50, Math.max(0, now - lastTime));
      const dtSec = dtMs / 1000;
      lastTime = now;

      const halfWidth = track.scrollWidth / 2;

      if (isCoastingRef.current && !isMouseDraggingRef.current && !isTouchDraggingRef.current) {
        const vx = velocityRef.current;
        if (Math.abs(vx) > 0.02 && halfWidth > 0) {
          let next = container.scrollLeft - vx * dtMs;
          while (next < 0) next += halfWidth;
          while (next >= halfWidth) next -= halfWidth;
          container.scrollLeft = next;

          // Smooth exponential decay (feels like native iOS/Android deceleration)
          const friction = Math.pow(0.94, dtMs / 16.67);
          velocityRef.current = vx * friction;
        } else {
          velocityRef.current = 0;
          isCoastingRef.current = false;
          scheduleResume(1200);
        }
      } else if (
        !prefersReduced &&
        !isPausedRef.current &&
        !isHoveredRef.current &&
        !isMouseDraggingRef.current &&
        !isTouchDraggingRef.current
      ) {
        carry += speedPxPerSec * dtSec;
        if (carry >= 1) {
          const step = Math.floor(carry);
          carry -= step;
          let next = container.scrollLeft + step;
          if (halfWidth > 0 && next >= halfWidth) {
            next -= halfWidth;
          }
          container.scrollLeft = next;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      clearResumeTimer();
    };
  }, []);

  // Native touch listeners so we can axis-lock cleanly without breaking vertical page scroll
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      const touch = e.touches[0];

      clearResumeTimer();
      isCoastingRef.current = false;
      velocityRef.current = 0;
      isTouchDraggingRef.current = true;
      isPausedRef.current = true;
      touchIntentRef.current = 'undecided';

      startXRef.current = touch.clientX;
      startYRef.current = touch.clientY;
      startScrollLeftRef.current = container.scrollLeft;
      lastTouchXRef.current = touch.clientX;
      lastTouchTimeRef.current = performance.now();
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!isTouchDraggingRef.current || e.touches.length !== 1) return;
      const touch = e.touches[0];
      const dx = touch.clientX - startXRef.current;
      const dy = touch.clientY - startYRef.current;

      if (touchIntentRef.current === 'undecided') {
        const absX = Math.abs(dx);
        const absY = Math.abs(dy);
        if (absX < 6 && absY < 6) return;

        if (absX > absY) {
          touchIntentRef.current = 'horizontal';
          setIsDragging(true);
        } else {
          touchIntentRef.current = 'vertical';
          isTouchDraggingRef.current = false;
          scheduleResume(600);
          return;
        }
      }

      if (touchIntentRef.current === 'horizontal') {
        if (e.cancelable) {
          e.preventDefault();
        }
        applyWrappedScroll(startScrollLeftRef.current - dx);

        const now = performance.now();
        const elapsed = now - lastTouchTimeRef.current;
        if (elapsed > 0) {
          const instantV = (touch.clientX - lastTouchXRef.current) / elapsed;
          // Slight smoothing to keep flick momentum natural
          velocityRef.current = velocityRef.current * 0.4 + instantV * 0.6;
        }
        lastTouchXRef.current = touch.clientX;
        lastTouchTimeRef.current = now;
      }
    };

    const onTouchEnd = () => {
      if (!isTouchDraggingRef.current) return;
      isTouchDraggingRef.current = false;
      setIsDragging(false);

      const wasHorizontal = touchIntentRef.current === 'horizontal';
      touchIntentRef.current = 'undecided';

      if (wasHorizontal && Math.abs(velocityRef.current) > 0.08) {
        isCoastingRef.current = true;
      } else {
        velocityRef.current = 0;
        scheduleResume(1200);
      }
    };

    container.addEventListener('touchstart', onTouchStart, { passive: true });
    container.addEventListener('touchmove', onTouchMove, { passive: false });
    container.addEventListener('touchend', onTouchEnd, { passive: true });
    container.addEventListener('touchcancel', onTouchEnd, { passive: true });

    return () => {
      container.removeEventListener('touchstart', onTouchStart);
      container.removeEventListener('touchmove', onTouchMove);
      container.removeEventListener('touchend', onTouchEnd);
      container.removeEventListener('touchcancel', onTouchEnd);
    };
  }, []);

  // Mouse/pen hover handlers (never triggered by sticky touch :hover)
  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    clearResumeTimer();
    isHoveredRef.current = true;
    isPausedRef.current = true;
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    isHoveredRef.current = false;
    if (isMouseDraggingRef.current) return;
    scheduleResume(120);
  };

  // Mouse / pen click-and-drag handlers (touch is handled natively above)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    const container = containerRef.current;
    if (!container) return;

    clearResumeTimer();
    isCoastingRef.current = false;
    velocityRef.current = 0;
    isMouseDraggingRef.current = true;
    isPausedRef.current = true;
    setIsDragging(true);

    startXRef.current = e.clientX;
    startScrollLeftRef.current = container.scrollLeft;
    container.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' || !isMouseDraggingRef.current) return;
    const dx = e.clientX - startXRef.current;
    applyWrappedScroll(startScrollLeftRef.current - dx);
  };

  const endMouseDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' || !isMouseDraggingRef.current) return;
    const container = containerRef.current;
    isMouseDraggingRef.current = false;
    setIsDragging(false);

    if (container && container.hasPointerCapture(e.pointerId)) {
      container.releasePointerCapture(e.pointerId);
    }

    if (!isHoveredRef.current) {
      scheduleResume(600);
    }
  };

  const handleScroll = () => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;
    const halfWidth = track.scrollWidth / 2;
    if (halfWidth > 0 && container.scrollLeft >= halfWidth) {
      container.scrollLeft -= halfWidth;
    }
  };

  const duplicated = [...testimonials, ...testimonials];

  return (
    <div
      ref={containerRef}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onFocus={() => {
        isPausedRef.current = true;
      }}
      onBlur={() => {
        if (!isHoveredRef.current && !isMouseDraggingRef.current && !isTouchDraggingRef.current) {
          isPausedRef.current = false;
        }
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endMouseDrag}
      onPointerCancel={endMouseDrag}
      onScroll={handleScroll}
      aria-label="Daftar ulasan pelanggan, bisa digeser ke kiri atau kanan"
      className={`testimonial-marquee relative overflow-x-auto py-3 no-scrollbar select-none touch-pan-y ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    >
      <div ref={trackRef} className="flex w-max gap-gutter-md items-stretch pr-gutter-md">
        {duplicated.map((item, idx) => (
          <article
            key={`${item.name}-${idx}`}
            aria-hidden={idx >= testimonials.length ? true : undefined}
            className="w-72 sm:w-80 shrink-0 flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-sm transition-all duration-300 md:hover:-translate-y-1.5 md:hover:shadow-lg"
          >
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-xs text-light-primary" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                “{item.quote}”
              </p>
            </div>
            <div className="flex items-center gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
              <span className="w-9 h-9 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center font-label text-label-md shrink-0">
                {item.initial}
              </span>
              <div className="flex flex-col">
                <span className="font-headline text-label-md text-light-on-surface">
                  {item.name}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {item.role}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
