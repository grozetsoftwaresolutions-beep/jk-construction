'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, CameraOff, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import styles from './home-projects.module.css';

export interface HomeProjectItem {
  id: string;
  title: string;
  image: string;
  alt: string;
  unoptimized?: boolean;
  status: string;
  locality?: string;
  built?: string;
  plot?: string;
  href: string;
  action: string;
  ariaLabel: string;
}

const coverSizes = '(max-width: 560px) 92vw, (max-width: 880px) 44vw, (max-width: 1440px) 30vw, 420px';
const VISIBLE_SLOTS = 3;

function ProjectCard({
  item,
  className,
}: {
  item: HomeProjectItem;
  className?: string;
}) {
  return (
    <article className={`${styles.card} ${className ?? ''}`}>
      <div className={styles.cover}>
        {item.image ? (
          <Image
            src={item.image}
            alt={item.alt}
            fill
            sizes={coverSizes}
            unoptimized={item.unoptimized}
          />
        ) : (
          <div className={styles.noPhoto}>
            <CameraOff size={23} aria-hidden="true" /> Photo unavailable
          </div>
        )}
        <span className={styles.status}>{item.status}</span>
      </div>
      <div className={styles.body}>
        <h3>{item.title}</h3>
        {item.locality && (
          <p className={styles.location}>
            <MapPin size={15} aria-hidden="true" />
            {item.locality}
          </p>
        )}
        {(item.built || item.plot) && (
          <dl className={styles.areas}>
            {item.built && (
              <div>
                <dt>Built-up</dt>
                <dd>{item.built}</dd>
              </div>
            )}
            {item.plot && (
              <div>
                <dt>Plot</dt>
                <dd>{item.plot}</dd>
              </div>
            )}
          </dl>
        )}
        <Link className={styles.link} href={item.href} aria-label={item.ariaLabel}>
          {item.action} <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export function HomeProjectsGrid({ items }: { items: HomeProjectItem[] }) {
  const count = items.length;
  const slotCount = Math.min(VISIBLE_SLOTS, count);
  const gridRef = useRef<HTMLDivElement>(null);
  const pausedSlotRef = useRef<number | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Desktop 3-card sequential book page-turn state (covers all items one by one).
  const [flipState, setFlipState] = useState(() => ({
    slots: Array.from({ length: slotCount }, (_, i) => i),
    prevSlots: Array.from({ length: slotCount }, () => null as number | null),
    flipTurn: 0,
    nextItem: slotCount % Math.max(1, count),
    turningSlot: -1,
    tick: 0,
  }));

  useEffect(() => {
    if (count <= VISIBLE_SLOTS) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const mq = window.matchMedia('(min-width: 741px)');

    const timer = window.setInterval(() => {
      if (!mq.matches) return;
      setFlipState((prev) => {
        const pausedSlot = pausedSlotRef.current;
        let slotToFlip = prev.flipTurn % slotCount;
        if (slotToFlip === pausedSlot) {
          slotToFlip = (slotToFlip + 1) % slotCount;
        }
        if (slotToFlip === pausedSlot) return prev;

        const visibleSet = new Set(prev.slots);
        let chosenItem = prev.nextItem % count;
        let attempts = 0;
        while (visibleSet.has(chosenItem) && attempts < count) {
          chosenItem = (chosenItem + 1) % count;
          attempts += 1;
        }

        const nextSlots = [...prev.slots];
        const nextPrevSlots = Array.from({ length: slotCount }, () => null as number | null);
        nextPrevSlots[slotToFlip] = prev.slots[slotToFlip];
        nextSlots[slotToFlip] = chosenItem;
        return {
          slots: nextSlots,
          prevSlots: nextPrevSlots,
          flipTurn: (slotToFlip + 1) % slotCount,
          nextItem: (chosenItem + 1) % count,
          turningSlot: slotToFlip,
          tick: prev.tick + 1,
        };
      });
    }, 3000);

    return () => window.clearInterval(timer);
  }, [count, slotCount]);

  useEffect(() => {
    if (count <= VISIBLE_SLOTS) return;
    const nextIdx = flipState.nextItem;
    const upcoming = items[nextIdx];
    const afterNext = items[(nextIdx + 1) % count];
    [upcoming, afterNext].forEach((entry) => {
      if (!entry?.image) return;
      const img = new window.Image();
      img.decoding = 'async';
      img.src = entry.image;
    });
  }, [count, flipState.nextItem, items]);

  useEffect(() => {
    if (flipState.turningSlot === -1) return;
    const activeTick = flipState.tick;
    const cleanup = window.setTimeout(() => {
      setFlipState((prev) =>
        prev.tick === activeTick
          ? {
              ...prev,
              turningSlot: -1,
              prevSlots: Array.from({ length: slotCount }, () => null as number | null),
            }
          : prev
      );
    }, 1050);
    return () => window.clearTimeout(cleanup);
  }, [flipState.turningSlot, flipState.tick, slotCount]);

  useEffect(() => {
    if (count <= 1 || paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const mq = window.matchMedia('(max-width: 740px)');
    if (!mq.matches) return;

    const timer = window.setInterval(() => {
      setSlideIndex((prev) => {
        const next = (prev + 1) % count;
        const grid = gridRef.current;
        const item = grid?.children[next] as HTMLElement | undefined;
        if (grid && item) {
          grid.scrollTo({
            left: item.offsetLeft - (grid.clientWidth - item.clientWidth) / 2,
            behavior: 'smooth',
          });
        }
        return next;
      });
    }, 3600);

    return () => window.clearInterval(timer);
  }, [count, paused]);

  function goToSlide(index: number) {
    const clamped = Math.max(0, Math.min(count - 1, index));
    setSlideIndex(clamped);
    const grid = gridRef.current;
    const item = grid?.children[clamped] as HTMLElement | undefined;
    if (grid && item) {
      grid.scrollTo({
        left: item.offsetLeft - (grid.clientWidth - item.clientWidth) / 2,
        behavior: 'smooth',
      });
    }
  }

  function handleScroll() {
    const grid = gridRef.current;
    if (!grid) return;
    const center = grid.scrollLeft + grid.clientWidth / 2;
    let closest = 0;
    let minDist = Infinity;
    Array.from(grid.children).forEach((child, idx) => {
      const el = child as HTMLElement;
      const dist = Math.abs(el.offsetLeft + el.clientWidth / 2 - center);
      if (dist < minDist) {
        minDist = dist;
        closest = idx;
      }
    });
    if (closest !== slideIndex) setSlideIndex(closest);
  }

  return (
    <>
      <div
        className={`${styles.grid} ${styles.desktopFlipGrid}`}
      >
        {flipState.slots.map((itemIdx, slotIdx) => {
          const item = items[itemIdx];
          if (!item) return null;
          const prevIdx = flipState.prevSlots[slotIdx];
          const prevItem = prevIdx !== null && prevIdx !== undefined ? items[prevIdx] : null;
          const isTurning = flipState.turningSlot === slotIdx && Boolean(prevItem);
          return (
            <div
              className={`${styles.flipSlot} ${isTurning ? styles.flipSlotActive : ''}`}
              key={`slot-${slotIdx}`}
              onMouseEnter={() => {
                pausedSlotRef.current = slotIdx;
              }}
              onMouseLeave={() => {
                if (pausedSlotRef.current === slotIdx) pausedSlotRef.current = null;
              }}
              onFocusCapture={() => {
                pausedSlotRef.current = slotIdx;
              }}
              onBlurCapture={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget) && pausedSlotRef.current === slotIdx) {
                  pausedSlotRef.current = null;
                }
              }}
            >
              <div className={styles.pageBase}>
                <ProjectCard item={item} />
              </div>
              {isTurning && prevItem && (
                <div
                  key={`leaf-${flipState.tick}`}
                  className={styles.pageLeaf}
                  aria-hidden="true"
                >
                  <div className={styles.pageShadowBand}>
                    <span className={styles.pageCastShadow} />
                  </div>
                  <div className={styles.peelMask}>
                    <div className={styles.peelInner}>
                      <ProjectCard item={prevItem} />
                    </div>
                    <span className={styles.peelFlap} />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div
        className={`${styles.grid} ${styles.mobileCarouselGrid}`}
        ref={gridRef}
        onScroll={handleScroll}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => window.setTimeout(() => setPaused(false), 4500)}
      >
        {items.map((item) => (
          <ProjectCard key={item.id} item={item} />
        ))}
      </div>

      {count > 1 && (
        <div className={styles.mobileControls} aria-label="Slide projects">
          <button
            type="button"
            className={styles.slideBtn}
            onClick={() => goToSlide(slideIndex - 1)}
            disabled={slideIndex === 0}
            aria-label="Previous project"
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <div className={styles.slideDots}>
            {Array.from({ length: count }, (_, idx) => (
              <button
                key={idx}
                type="button"
                className={`${styles.slideDot} ${idx === slideIndex ? styles.slideDotActive : ''}`}
                onClick={() => goToSlide(idx)}
                aria-label={`View project ${idx + 1}`}
                aria-pressed={idx === slideIndex}
              />
            ))}
          </div>
          <button
            type="button"
            className={styles.slideBtn}
            onClick={() => goToSlide(slideIndex + 1)}
            disabled={slideIndex === count - 1}
            aria-label="Next project"
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      )}
    </>
  );
}
