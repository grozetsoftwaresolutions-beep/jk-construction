import Link from 'next/link';
import { ExternalLink, MapPin } from 'lucide-react';
import styles from './home-branches.module.css';

const OFFICE_MAPS_URL = 'https://www.google.com/maps?q=10.990082740783691,79.43853759765625&z=17&hl=en';

export function HomeBranches() {
  return (
    <section className={`section section-sky ${styles.section}`} aria-labelledby="home-branches-title">
      <div className="wrap">
        <div className={styles.header}>
          <div>
            <p className={styles.eyebrow}>Our Office</p>
            <h2 id="home-branches-title">Find us in Thirubuvanam</h2>
            <p>Meet our civil engineering team at our office in Thirubuvanam, Thanjavur Dt.</p>
          </div>
          <Link className="text-link" href="/contact">View contact options</Link>
        </div>

        <div className={styles.grid}>
          <article className={styles.card}>
            <div className={styles.cardTop}>
              <span className={styles.branchTag}>Our Office</span>
              <span className={styles.pinBadge} aria-hidden="true">
                <MapPin size={19} />
              </span>
            </div>
            <h3>Thirubuvanam Office</h3>
            <p className={styles.address}>
              Keela Salai Main Road, AJ Complex 1st Floor, Thirubuvanam - 612103, Thanjavur Dt
            </p>
            <div className={styles.hours}>
              <p><strong>Phone:</strong> <a href="tel:+919940850190">+91 99408 50190</a> · <a href="tel:+919791384384">+91 97913 84384</a></p>
              <p><strong>Email:</strong> <a href="mailto:jkconstructionpromoters@gmail.com">jkconstructionpromoters@gmail.com</a></p>
              <p><strong>Motto:</strong> Your Satisfaction is Our Priority</p>
            </div>
            <div className={styles.actions}>
              <a
                href={OFFICE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.locationBtn}
              >
                <MapPin size={16} aria-hidden="true" />
                <span>Open location</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </article>

          <a
            href={OFFICE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.mapCard}
            aria-label="View on Google Maps — JK Construction & Promoters Thirubuvanam office location"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/jk-office-map.webp"
              alt="Satellite map showing JK Construction & Promoters office in Thirubuvanam, Thanjavur Dt"
              className={styles.mapImg}
              width={900}
              height={540}
              loading="lazy"
              decoding="async"
            />
            <span className={styles.mapBadge}>
              <MapPin size={14} aria-hidden="true" />
              <span>View on Google Maps</span>
              <ExternalLink size={13} aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
