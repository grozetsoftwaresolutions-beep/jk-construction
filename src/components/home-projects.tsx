import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Entry } from '@/lib/content';
import { publicImages } from '@/lib/media';
import { mediaSrc } from '@/lib/paths';
import { CLIENT_SAMPLE_PROJECTS, sampleProjectPhotos } from '@/lib/sample-project-photos';
import { HomeProjectsGrid, type HomeProjectItem } from './home-projects-grid';
import styles from './home-projects.module.css';

const projectStatuses = { COMPLETED:'Completed', ONGOING:'Ongoing', PLANNED:'Planned' };

export async function HomeProjects({projects}:{projects:Entry[]}) {
  const images = await publicImages(projects.flatMap(({published})=>published.images.slice(0,1)));
  const covers = new Map(images.map(image=>[image.id,image]));

  const items: HomeProjectItem[] = projects.length
    ? projects.map(({id,slug,published}) => {
        const cover = covers.get(published.images[0]);
        const fallback = sampleProjectPhotos[slug];
        return {
          id,
          title: published.title,
          image: cover ? mediaSrc(cover.id, 768) : (fallback?.src ?? ''),
          alt: cover ? cover.alt : (fallback?.alt ?? published.title),
          unoptimized: Boolean(cover),
          status: projectStatuses[published.status],
          locality: published.locality || undefined,
          built: published.built || undefined,
          plot: published.plot || undefined,
          href: '/projects/' + slug,
          action: 'View project',
          ariaLabel: 'View project: ' + published.title,
        };
      })
    : [
        ...CLIENT_SAMPLE_PROJECTS.COMPLETED,
        ...CLIENT_SAMPLE_PROJECTS.ONGOING,
        ...CLIENT_SAMPLE_PROJECTS.PLANNED,
      ].map((p) => ({
        id: p.id,
        title: p.title,
        image: p.coverSrc,
        alt: p.coverAlt,
        unoptimized: false,
        status: projectStatuses[p.status],
        locality: p.locality,
        built: p.built,
        plot: p.plot,
        href: `/projects?status=${p.status}`,
        action: 'View project',
        ariaLabel: 'View project: ' + p.title,
      }));

  return <section className={`section ${styles.section}`} aria-labelledby="home-projects-title">
    <div className="wrap">
      <header className={styles.header}>
        <div>
          <h2 id="home-projects-title">Featured homes <em>&amp; builds</em></h2>
          <p>{projects.length?'Explore JK Construction & Promoters’ work across Thanjavur and the Delta District.':'Explore design illustrations for homes in Thanjavur and the Delta District.'}</p>
        </div>
        <div className={styles.total}><strong>50+</strong><span>Projects</span></div>
      </header>

      <HomeProjectsGrid items={items} />
      <Link className="text-link" href="/projects">View all projects <ArrowUpRight size={17} aria-hidden="true"/></Link>
    </div>
  </section>;
}
