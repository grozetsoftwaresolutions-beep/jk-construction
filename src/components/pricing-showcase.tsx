'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeftRight, ArrowRight, Building2, Calculator, CheckCircle2, ChevronDown, House, Package } from 'lucide-react';
import { inr, tierUpperFloorRatePaise, type Catalog } from '@/lib/estimate';
import styles from './pricing-showcase.module.css';

const tierMeta: Record<string, { badge: string; highlights: string[]; featured?: boolean }> = {
  basic: {
    badge: 'Economy & Quality',
    highlights: [
      '550D CRS steel & Ultratech / Dalmia cement',
      'Flyash / Country Brick with M-Sand & P-Sand',
      'Finolex plumbing, Berger paint & Godrej locks',
    ],
  },
  standard: {
    badge: 'Value for Money',
    featured: true,
    highlights: [
      'JSW / Shyam (Primary) steel & Chamber Bricks',
      'Parryware fittings & Legrand / Lisha switches',
      'Tiles ₹60 / ₹60 (up to) & MS / SS railing',
    ],
  },
  premium: {
    badge: 'Premium Home',
    highlights: [
      'TATA steel & Wirecut Bricks with Ultratech / Dalmia',
      'Finolex wires, Parryware fittings & Legrand switches',
      'Teak Wood / UPVC windows & tiles ₹70 / ₹50 (up to)',
    ],
  },
};

const tierIcons = new Map([
  ['basic', Package],
  ['standard', House],
  ['premium', Building2],
]);

export function PricingShowcase({ config }: { config: Catalog }) {
  const tiers = config.tiers.filter((t) => t.unit === 'area' && t.id !== 'luxury');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [calcClicked, setCalcClicked] = useState(false);
  const [mobileTierIndex, setMobileTierIndex] = useState(0);
  const [mobileCompare, setMobileCompare] = useState(false);

  const safeMobileIndex = Math.min(mobileTierIndex, Math.max(0, tiers.length - 1));
  const compareSpecs = config.specs.filter((s) =>
    tiers.some((tier) => Boolean(tier.specs[s.id]?.trim()))
  );
  const compareExcludes = tiers.some((tier) => tier.excludes.length > 0);
  const slideOffset = tiers.length > 0 ? -(safeMobileIndex * 100) / tiers.length : 0;

  return (
    <section className={styles.section} aria-labelledby="pricing-tiers-heading">
      <div className="wrap">
        <div className={styles.introRow}>
          <div>
            <p className={styles.eyebrow}>Residential Construction Packages</p>
            <h2 id="pricing-tiers-heading" className={styles.heading}>Compare our building packages</h2>
            <p className={styles.subtext}>
              Compare our Basic, Standard and Premium planning tiers, then calculate a floor-by-floor estimate for your plot.
            </p>
          </div>
          <div className={styles.calcActions}>
            <Link
              href="/cost-calculator"
              className={`${styles.calcPill} ${calcClicked ? '' : styles.calcPillShake}`}
              onClick={() => setCalcClicked(true)}
            >
              <Calculator size={16} aria-hidden="true" />
              <span>Open cost calculator</span>
            </Link>
            <button
              type="button"
              className={`${styles.mobileCompareBtn} ${mobileCompare ? styles.mobileCompareBtnActive : ''}`}
              aria-pressed={mobileCompare}
              onClick={() => setMobileCompare((prev) => !prev)}
            >
              <ArrowLeftRight size={15} aria-hidden="true" />
              <span>{mobileCompare ? 'Back to cards' : 'Compare'}</span>
            </button>
          </div>
        </div>

        <div className={styles.mobileTierTabs} data-tiers={tiers.length} role="tablist" aria-label="Choose package tier">
          {tiers.map((tier, idx) => {
            const tabTone =
              tier.id === 'standard'
                ? styles.mobileTierBtnStandard
                : tier.id === 'premium'
                  ? styles.mobileTierBtnPremium
                  : styles.mobileTierBtnBasic;
            const active = !mobileCompare && safeMobileIndex === idx;
            return (
              <button
                key={tier.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`${styles.mobileTierBtn} ${tabTone} ${active ? styles.mobileTierBtnActive : ''}`}
                onClick={() => {
                  setMobileCompare(false);
                  setMobileTierIndex(idx);
                }}
              >
                {tier.name}
              </button>
            );
          })}
        </div>

        {mobileCompare && tiers.length >= 2 && (
          <div className={styles.mobileCompareView} aria-label="Package specification comparison">
            <div className={styles.mobileCompareScroll}>
              <div
                className={styles.mobileCompareHeader}
                style={{ gridTemplateColumns: `repeat(${tiers.length}, minmax(0, 1fr))` }}
              >
                {tiers.map((tier) => (
                  <div
                    key={tier.id}
                    className={`${styles.mobileCompareColHead} ${
                      tier.id === 'premium'
                        ? styles.mobileCompareColPremium
                        : tier.id === 'basic'
                          ? styles.mobileCompareColBasic
                          : ''
                    }`}
                  >
                    <span className={styles.mobileCompareTierLabel}>{tier.name}</span>
                    <strong className={styles.mobileCompareRate}>
                      {tier.ratePaise !== null ? `${inr(tier.ratePaise)}/sq.ft` : 'Custom'}
                    </strong>
                  </div>
                ))}
              </div>
              <div className={styles.mobileCompareRows}>
                {compareSpecs.map((spec) => (
                  <div key={spec.id} className={styles.mobileCompareRow}>
                    <div className={styles.mobileCompareSpecName}>{spec.name}</div>
                    <div
                      className={styles.mobileCompareCols}
                      style={{ gridTemplateColumns: `repeat(${tiers.length}, minmax(0, 1fr))` }}
                    >
                      {tiers.map((tier) => (
                        <div
                          key={tier.id}
                          className={`${styles.mobileCompareCell} ${
                            tier.id === 'premium' ? styles.mobileCompareCellPremium : ''
                          }`}
                        >
                          {tier.specs[spec.id]?.trim() || '—'}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
                {compareExcludes && (
                  <div className={styles.mobileCompareRow}>
                    <div className={styles.mobileCompareSpecName}>Exclusions / Extra Charges</div>
                    <div
                      className={styles.mobileCompareCols}
                      style={{ gridTemplateColumns: `repeat(${tiers.length}, minmax(0, 1fr))` }}
                    >
                      {tiers.map((tier) => (
                        <div key={tier.id} className={styles.mobileCompareCell}>
                          {tier.excludes.join(' ') || '—'}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <div className={`${styles.mobileCarouselViewport} ${mobileCompare ? styles.mobileViewportHidden : ''}`}>
          <div
            className={styles.grid}
            data-tiers={tiers.length}
            style={
              {
                '--mobile-tier-count': String(Math.max(1, tiers.length)),
                '--mobile-tier-offset': `${slideOffset}%`,
              } as React.CSSProperties
            }
          >
          {tiers.map((tier, idx) => {
            const Icon = tierIcons.get(tier.id) ?? Package;
            const meta = tierMeta[tier.id];
            const isStandard = tier.id === 'standard';
            const isPremium = tier.id === 'premium';
            const cardClass = isStandard
              ? `${styles.card} ${styles.featured}`
              : isPremium
                ? `${styles.card} ${styles.luxury}`
                : styles.card;
            const bullets = tier.includes.length > 0 ? tier.includes : (meta?.highlights ?? []);
            const upperRate = tier.ratePaise !== null ? tierUpperFloorRatePaise(tier) : null;
            const specRows = config.specs.filter((s) => Boolean(tier.specs[s.id]?.trim()));
            const isExpanded = expandedId === tier.id;

            return (
              <article
                key={tier.id}
                className={`${cardClass} ${styles.clickableCard}`}
                style={{ animationDelay: `${idx * 90}ms` }}
                onClick={(e) => {
                  if ((e.target as HTMLElement).closest('a, button')) return;
                  if (specRows.length > 0) setExpandedId(isExpanded ? null : tier.id);
                }}
              >
                <div className={styles.cardTop}>
                  <span className={styles.iconWrap} aria-hidden="true">
                    <Icon size={23} />
                  </span>
                  {meta?.badge && <span className={styles.badge}>{meta.badge}</span>}
                </div>

                <h3 className={styles.tierName}>{tier.name}</h3>
                <div className={styles.rateRow}>
                  <div className={styles.rateMain}>
                    <span className={styles.rateValue}>
                      {tier.ratePaise === null ? 'Custom quote' : inr(tier.ratePaise)}
                    </span>
                    {tier.ratePaise !== null && (
                      <span className={styles.rateUnit}>
                        / sq.ft{upperRate !== null ? ' (Ground floor)' : ''}
                      </span>
                    )}
                  </div>
                  {upperRate !== null && (
                    <div className={styles.upperRate}>
                      <strong>{inr(upperRate)}</strong> <span>/ sq.ft (1st, 2nd &amp; 3rd floors)</span>
                    </div>
                  )}
                </div>

                <p className={styles.description}>{tier.description}</p>

                {bullets.length > 0 && (
                  <ul className={styles.features}>
                    {bullets.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={16} className={styles.checkIcon} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {specRows.length > 0 && (
                  <>
                    <button
                      type="button"
                      className={styles.specToggle}
                      aria-expanded={isExpanded}
                      onClick={() => setExpandedId(isExpanded ? null : tier.id)}
                    >
                      <span>{isExpanded ? 'Hide material specifications' : 'View material specifications'}</span>
                      <ChevronDown
                        size={16}
                        className={`${styles.specChevron} ${isExpanded ? styles.specChevronOpen : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                    {isExpanded && (
                      <dl className={styles.specList}>
                        {specRows.map((spec) => (
                          <div key={spec.id} className={styles.specItem}>
                            <dt>{spec.name}</dt>
                            <dd>{tier.specs[spec.id]}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </>
                )}

                {tier.excludes.length > 0 && (
                  <p className={styles.excludesNote}>
                    <strong>Exclusions:</strong> {tier.excludes.join(' ')}
                  </p>
                )}

                <div className={styles.actions}>
                  <Link href={`/cost-calculator?tier=${tier.id}`} className={styles.primaryBtn}>
                    <span>Estimate with {tier.name}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
          </div>
        </div>

        <p className={styles.disclaimer}>{config.disclaimer}</p>
      </div>
    </section>
  );
}
