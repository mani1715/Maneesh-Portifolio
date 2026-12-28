'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import { contact, projects } from '@/lib/portfolio-data';

const limit = (n: number) => Math.max(-1, Math.min(1, n));

// Pointer work stays on the element under the cursor. Scrolling only updates visible layers.
export function Motion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = root.current;
    if (!container) return;
    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    const fine = matchMedia('(hover: hover) and (pointer: fine)');
    const visible = new Set<HTMLElement>();
    const layers = container.querySelectorAll<HTMLElement>('[data-depth]');
    const reveals = container.querySelectorAll<HTMLElement>('.reveal');
    let frame = 0;
    let current: HTMLElement | null = null;
    let point: {x: number; y: number} | null = null;

    function draw() {
      frame = 0;
      if (current && point) {
        const r = current.getBoundingClientRect();
        const x = limit(2 * (point.x - r.left) / r.width - 1);
        const y = limit(2 * (point.y - r.top) / r.height - 1);
        current.style.setProperty('--mx', x.toFixed(3));
        current.style.setProperty('--my', y.toFixed(3));
      }
      visible.forEach(layer => {
        const box = layer.getBoundingClientRect();
        const progress = layer.dataset.depth === 'hero'
          ? Math.max(0, limit((100 - box.top) / box.height))
          : limit((innerHeight - 2 * box.top - box.height) / (box.height + innerHeight));
        layer.style.setProperty('--travel', progress.toFixed(3));
      });
    }
    function request() {
      if (!frame && motion.matches) frame = requestAnimationFrame(draw);
    }
    function reset() {
      current?.style.removeProperty('--mx');
      current?.style.removeProperty('--my');
      current = null;
      point = null;
    }
    function move(e: PointerEvent) {
      if (!fine.matches || e.pointerType === 'touch') return;
      const next = (e.target as Element).closest<HTMLElement>('[data-depth]');
      if (current !== next) reset();
      if (!next) return;
      current = next;
      point = {x: e.clientX, y: e.clientY};
      request();
    }

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const el = entry.target as HTMLElement;
        if (entry.isIntersecting) {
          el.classList.remove('pending');
          if (el.hasAttribute('data-depth')) visible.add(el);
          else observer.unobserve(el);
        } else visible.delete(el);
      }
      request();
    }, { rootMargin: '60px 0px' });

    function stop() {
      observer.disconnect();
      visible.clear();
      cancelAnimationFrame(frame);
      frame = 0;
      reset();
      container?.removeEventListener('pointermove', move);
      container?.removeEventListener('pointerleave', reset);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
      layers.forEach(el => el.style.removeProperty('--travel'));
      reveals.forEach(el => el.classList.remove('pending'));
    }
    function start() {
      stop();
      if (!motion.matches) return;
      for (const el of reveals) {
        if (el.getBoundingClientRect().top > innerHeight + 60) {
          el.classList.add('pending');
          observer.observe(el);
        }
      }
      layers.forEach(el => observer.observe(el));
      container?.addEventListener('pointermove', move);
      container?.addEventListener('pointerleave', reset);
      window.addEventListener('scroll', request, {passive: true});
      window.addEventListener('resize', request);
    }
    start();
    motion.addEventListener('change', start);
    return () => {
      stop();
      motion.removeEventListener('change', start);
    };
  }, []);
  return <div ref={root} className="portfolio-root">{children}</div>;
}

function Orbit() {
  return (
    <svg className="orbits" aria-hidden="true" viewBox="0 0 680 570" fill="none">
      <defs>
        <linearGradient id="orbit-line" x1="0%" y1="0%" x2="100%" y2="80%">
          <stop stopColor="currentColor" stopOpacity=".7" />
          <stop offset=".5" stopColor="currentColor" stopOpacity=".04" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".65" />
        </linearGradient>
        <radialGradient id="bead" cx=".32" cy=".24" r=".8">
          <stop stopColor="white" />
          <stop offset=".3" stopColor="currentColor" />
          <stop offset=".9" stopColor="#211735" />
          <stop offset="1" stopColor="currentColor" />
        </radialGradient>
      </defs>
      <g transform="rotate(-32 340 285)">
        <ellipse cx="340" cy="285" rx="370" ry="180" stroke="url(#orbit-line)" />
        <ellipse cx="340" cy="285" rx="348" ry="203" stroke="url(#orbit-line)" strokeDasharray="2 7" />
        <circle cx="710" cy="285" r="9" fill="url(#bead)" />
        <circle cx="-30" cy="285" r="6" fill="url(#bead)" />
      </g>
      <g transform="rotate(26 340 285)">
        <ellipse cx="340" cy="285" rx="346" ry="224" stroke="url(#orbit-line)" opacity=".72" />
        <circle cx="90" cy="130" r="4" fill="currentColor" />
      </g>
    </svg>
  );
}

function ProjectDeck() {
  const [{ index, direction }, setDeck] = useState({ index: 0, direction: 0 });
  const start = useRef<{x: number; y: number; time: number} | null>(null);
  const handledTouch = useRef(false);
  const project = projects[index];
  const phone = project.screenshots.find(shot => shot.format === 'mobile');
  const select = (step: 1 | -1) => setDeck(current => ({
    index: (current.index + step + projects.length) % projects.length,
    direction: step,
  }));
  // Retain the departing card for the transition. A quick reversal can then
  // bring the same element back from its current position, without a timer.
  const offsets = direction === 1 ? [2, 1, 0, -1] : direction === -1 ? [3, 2, 1, 0] : [2, 1, 0];
  return (
    <div
      className="deck"
      data-direction={direction}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured projects"
      style={{ '--accent': project.ink } as CSSProperties}
      onKeyDown={event => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          select(event.key === 'ArrowRight' ? 1 : -1);
        }
      }}
    >
      <div className="hero-stage" data-depth="hero"
        onPointerDown={() => { handledTouch.current = false; }}
        onTouchStart={event => {
          const t = event.touches[0];
          start.current = event.touches.length === 1 ? { x: t.clientX, y: t.clientY, time: event.timeStamp } : null;
        }}
        onTouchEnd={event => {
          if (!start.current) return;
          const t = event.changedTouches[0];
          const dx = t.clientX - start.current.x;
          const dy = t.clientY - start.current.y;
          if (Math.abs(dx) > Math.max(42, Math.abs(dy) * 1.5)) {
            handledTouch.current = true;
            select(dx < 0 ? 1 : -1);
          } else if (Math.hypot(dx, dy) < 10 && event.timeStamp - start.current.time < 450) {
            // Some touch browsers suppress the next synthetic click after a horizontal fling.
            const link = (event.target as HTMLElement).closest('a');
            if (link) {
              handledTouch.current = true;
              link.click();
            }
          }
          start.current = null;
        }}
        onTouchCancel={() => { start.current = null; }}
      >
        <Orbit />
        <Link className="scene" href={`/work/${project.slug}`} aria-label={`Explore ${project.name}`}
          onClick={e => {
            if (e.detail && handledTouch.current) e.preventDefault();
          }}>
          {offsets.map(offset => {
            const card = projects[(index + offset + projects.length) % projects.length];
            const depth = offset === -1 ? 'exit-front' : offset === 3 ? 'exit-back' : `depth-${offset}`;
            return (
              <div className={`hero-frame ${depth}`} key={card.slug} aria-hidden="true">
                <div className="frame-bar">
                  <span className="window-dots"><i/><i/><i/></span>
                  {card.shortName}
                  {offset === 0 && <ArrowUpRight size={14}/>}
                </div>
                <Image className="frame-screen" src={card.cover.src} alt="" width={1600} height={1000} loading="eager" fetchPriority={offset ? 'low' : 'high'} />
              </div>
            );
          })}
          {phone && (
            <div className="deck-phone" key={phone.src}>
              <Image src={phone.src} loading="eager" alt="" width={390} height={844} />
            </div>
          )}
        </Link>
      </div>
      <div className="deck-controls">
        <button aria-label="Previous project" onClick={() => select(-1)}><ArrowLeft size={18} /></button>
        <div aria-live="polite" aria-atomic="true" className="deck-caption">
          <span>{String(index + 1).padStart(2,'0')} / {String(projects.length).padStart(2,'0')}</span>
          <Link href={`/work/${project.slug}`}>{project.shortName}</Link>
        </div>
        <button aria-label="Next project" onClick={() => select(1)}><ArrowRight size={18} /></button>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <>
      <section className="container hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="dot" />Open to full-stack developer roles</div>
          <h1><span>Maneesh</span> <em>Ettela.</em></h1>
          <p className="intro">
            I’ve launched two client apps and built a tool that helps wedding guests find their photos with a selfie.
          </p>
          <p className="hero-education">B.Tech in AI &amp; ML <span aria-hidden="true">·</span> {contact.graduation}</p>
          <div className="actions">
            <a className="button primary-button" href="#work">Explore my work <ArrowRight size={17}/></a>
            <a className="text-link" href={contact.resume} target="_blank" rel="noreferrer">
              <FileText size={16} aria-hidden="true" /> View résumé
            </a>
          </div>
        </div>
        <ProjectDeck />
      </section>
      <div className="container hero-bottom">
        <div className="stack-strip">
          <span className="stack-label">Core stack</span>
          <div className="stack-pills">
            {['React', 'TypeScript', 'Python', 'FastAPI', 'Java', 'PostgreSQL'].map(skill => <span key={skill}>{skill}</span>)}
          </div>
        </div>
        <span className="hero-location">Guntur, Andhra Pradesh · India</span>
      </div>
    </>
  );
}
