'use client';

import { useEffect, useRef, type CSSProperties } from 'react';

export function ProcessTimeline({
  items,
}: {
  items: ReadonlyArray<ReadonlyArray<string>>;
}) {
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      el.setAttribute('data-visible', 'true');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          el.setAttribute('data-visible', 'true');
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.12 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <ol
      ref={listRef}
      className="timeline timeline-slide-in"
      data-visible="false"
    >
      {items.map(([title, text], idx) => (
        <li
          key={title}
          style={{ '--step-idx': idx } as CSSProperties}
        >
          <div>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
