'use client';

import { useEffect, useState } from 'react';
import { mediaSrc } from '@/lib/paths';
import type { PublicImage } from '@/lib/media';
import styles from './home-hero-photo.module.css';

export const desktopHero = '/images/hero-desktop-1.webp';
const desktopVariants = '/images/hero-desktop-1-1280.webp 1280w, ' + desktopHero + ' 1672w';
const mobileHeroFirst = '/images/hero-mobile-1.jpg';

const extraSlides = [
  { src: '/images/hero-desktop-2.webp?v=2', mobileSrc: '/images/hero-mobile-2.jpg', alt: 'Warmly illuminated two-storey residence framed by trees and lawn at sunset', position: '60% 0%' },
  { src: '/images/hero-desktop-3.webp?v=2', mobileSrc: '/images/hero-mobile-3.jpg', alt: 'Stone-clad cottage residence with glass conservatory and garden seating at dusk', position: '60% 58%' },
  { src: '/images/hero-desktop-4.webp?v=2', mobileSrc: '/images/hero-mobile-4.jpg', alt: 'Contemporary hip-roof villa with warm soffit lighting and paved courtyard at twilight', position: '58% 82%', shiftRight: '8%' },
  { src: '/images/hero-desktop-5.webp?v=2', mobileSrc: '/images/hero-mobile-1.jpg', alt: 'Modern two-storey tropical home surrounded by palms and garden lighting at dusk', position: '62% 58%' },
];

export function HomeHeroPhoto({ image }: { image?: PublicImage }) {
  const [active, setActive] = useState(0);
  const firstSrc = image ? mediaSrc(image.id, 1200) : desktopHero;
  const firstSrcSet = image
    ? [480, 768, 1200, 1800].map((width) => mediaSrc(image.id, width) + ' ' + width + 'w').join(', ')
    : desktopVariants;

  const totalSlides = 1 + extraSlides.length;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % totalSlides);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [totalSlides]);

  return (
    <figure className="hero-photo">
      <div className={active === 0 ? `${styles.slide} ${styles.slideActive}` : styles.slide}>
        <picture>
          <source media="(max-width: 740px)" srcSet={mobileHeroFirst} sizes="100vw" />
          <img
            src={firstSrc}
            srcSet={firstSrcSet}
            sizes="100vw"
            fetchPriority="high"
            alt="Residential architecture"
            width={image?.width ?? 1920}
            height={image?.height ?? 800}
          />
        </picture>
      </div>

      {extraSlides.map((slide, idx) => {
        const slideIndex = idx + 1;
        return (
          <div
            key={slide.src}
            className={active === slideIndex ? `${styles.slide} ${styles.slideActive}` : styles.slide}
            aria-hidden={active !== slideIndex}
          >
            <picture>
              <source media="(max-width: 740px)" srcSet={slide.mobileSrc} sizes="100vw" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={slide.src}
                sizes="100vw"
                alt={slide.alt}
                width={1672}
                height={941}
                style={{ objectPosition: slide.position, ...('shiftRight' in slide && slide.shiftRight ? { marginLeft: slide.shiftRight } : {}) }}
                loading="eager"
                decoding="async"
              />
            </picture>
          </div>
        );
      })}
    </figure>
  );
}
