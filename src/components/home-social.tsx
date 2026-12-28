import Image from 'next/image';
import { ArrowUpRight, Facebook, Instagram, Youtube } from 'lucide-react';
import { brochureSymbol } from '@/lib/paths';
import styles from './home-social.module.css';

const profiles = [
  {
    platform: 'Instagram',
    account: '@jk_construction_promoters',
    action: 'Follow on Instagram',
    href: 'https://www.instagram.com/jk_construction_promoters?gwpx=MWdhZjRnb3Z2OXY5ZA==',
    icon: Instagram,
    theme: styles.instagram,
  },
  {
    platform: 'Facebook',
    account: 'JK Construction & Promoters',
    action: 'Visit Facebook',
    href: 'https://www.facebook.com/share/1CMLQWkTcn/',
    icon: Facebook,
    theme: styles.facebook,
  },
  {
    platform: 'YouTube',
    account: 'JK Construction & Promoters',
    action: 'Watch on YouTube',
    href: 'https://youtube.com/shorts/AOspAzpjMHM?si=-bX1v9DEULIX17eY',
    icon: Youtube,
    theme: styles.youtube,
  },
];

type HomeSocialProps = {
  instagramFollowers?: string;
  facebookFollowers?: string;
  youtubeSubscribers?: string;
};

export function HomeSocial({
  instagramFollowers = '1.5K',
  facebookFollowers = '1.2K',
  youtubeSubscribers = '1K',
}: HomeSocialProps) {
  const counts: Record<string, { value: string; unit: string }> = {
    Instagram: { value: instagramFollowers, unit: 'Followers' },
    Facebook: { value: facebookFollowers, unit: 'Followers' },
    YouTube: { value: youtubeSubscribers, unit: 'Subscribers' },
  };

  return <section className={`section ${styles.section}`} aria-labelledby="home-social-title">
    <div className="wrap">
      <h2 id="home-social-title">Connect with <span className={styles.headingAccent}>JK Construction &amp; Promoters</span></h2>
      <ul className={styles.grid}>
        {profiles.map(({platform,account,action,href,icon:Icon,theme})=>{
          const stat=counts[platform];
          return <li className={`${styles.card} ${theme}`} key={platform}>
            <div className={styles.identity}>
              <span className={styles.logo}>
                <Image src={brochureSymbol} alt="" width={44} height={44} unoptimized/>
              </span>
              <div>
                <h3>{platform}</h3>
                <p>{account}</p>
              </div>
            </div>
            {stat?.value&&<div className={styles.stats}><strong>{stat.value}</strong><span>{stat.unit}</span></div>}
            <a className={styles.link} href={href}>
              <Icon size={18} aria-hidden="true"/>
              {action}
              <ArrowUpRight className={styles.arrow} size={16} aria-hidden="true"/>
            </a>
          </li>;
        })}
      </ul>
    </div>
  </section>;
}
