'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Code2, Globe2, MapPin } from 'lucide-react';
import { Hero, Motion } from './motion';
import { projects, contact, type Project, type Shot } from '@/lib/portfolio-data';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="container nav-container">
          <Link className="wordmark" href="/" aria-label={`${contact.name} home`}>
            Maneesh<span className="wordmark-dot">.</span>
          </Link>

          <button
            ref={toggle}
            className={`menu-toggle ${open ? 'is-active' : ''}`}
            aria-expanded={open}
            aria-controls="main-nav"
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            onClick={() => setOpen(!open)}
          >
            <span className="menu-bar menu-bar-top" />
            <span className="menu-bar menu-bar-bottom" />
          </button>

          <nav
            id="main-nav"
            className={`nav-links ${open ? 'is-open' : ''}`}
            aria-label="Main navigation"
          >
            <Link href="/#work" onClick={() => setOpen(false)}>
              Work
            </Link>
            <Link href="/#about" onClick={() => setOpen(false)}>
              About
            </Link>
            {contact.resume && (
              <a
                href={contact.resume}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
              >
                Résumé
              </a>
            )}
            <Link
              className="nav-contact-btn"
              href="/#contact"
              onClick={() => setOpen(false)}
            >
              Let’s talk
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div className="footer-left">
          <span className="footer-name">© {new Date().getFullYear()} {contact.name}</span>
          <span className="footer-divider">/</span>
          <span className="footer-tagline">Guntur, India</span>
        </div>
        <div className="footer-right">
          <a className="back-to-top" href="#main" aria-label="Back to top">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

function Preview({ shot, eager = false }: { shot: Shot; eager?: boolean }) {
  const mobile = shot.format === 'mobile';
  return (
    <span className={mobile ? 'preview mobile-preview' : 'preview'}>
      <Image
        src={shot.src}
        alt={shot.alt}
        width={mobile ? 390 : 1600}
        height={mobile ? 844 : 1000}
        loading={eager ? 'eager' : 'lazy'}
        className="preview-img"
      />
    </span>
  );
}

function Showcase({ project }: { project: Project }) {
  const phone = project.screenshots.find(shot => shot.format === 'mobile');
  return (
    <div
      className="showcase"
      style={{ '--project-bg': project.color, '--project-ink': project.ink } as CSSProperties}
    >
      <Preview shot={project.cover} />
      {phone && <Preview shot={phone} />}
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="project-links">
      {project.live && (
        <a href={project.live} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name}`}>
          <Globe2 size={16} /> Live site
        </a>
      )}
      <a href={project.source} target="_blank" rel="noreferrer" aria-label={`${project.name} on GitHub`}>
        <Code2 size={17} /> GitHub
      </a>
    </div>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <article className={`project-card reveal project-${index}`} data-project={project.slug}>
      <Link
        className="project-preview-link" data-depth="project"
        href={`/work/${project.slug}`}
        aria-label={`View ${project.name} case study`}
      >
        <Showcase project={project} />
        <span className="preview-hover">
          View case study
        </span>
      </Link>
      <div className="project-meta">
        <div className="meta-left">
          <span className="category-tag">
            {project.category}{project.status === 'In development' && ' · In development'}
          </span>
          <h3>
            <Link href={`/work/${project.slug}`}>{project.name}</Link>
          </h3>
          <p>{project.summary}</p>
          <ProjectLinks project={project} />
        </div>
        <Link
          className="circle-link"
          href={`/work/${project.slug}`}
          aria-label={`View ${project.name} case study`}
        >
          <ArrowUpRight size={21} />
        </Link>
      </div>
    </article>
  );
}

export default function Portfolio() {
  return (
    <Motion>
      <Header />
      <main id="main">
        <Hero />

        <section className="container work-section" id="work">
          <div className="section-heading reveal">
            <div>
              <span className="eyebrow">Portfolio</span>
              <h2>Selected work.</h2>
            </div>
            <p>Five projects, from a family food store to tools for photography studios.</p>
          </div>
          <div className="featured-projects">
            {projects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        </section>

        <section className="container about-section" id="about">
          <div className="about-heading reveal">
            <span className="eyebrow">About me</span>
            <h2>Behind the <em>work.</em></h2>
            <figure className="portrait" data-depth="photo">
              <div className="portrait-print">
                <Image src={contact.portrait} alt="Maneesh Ettela standing in a green hillside tea garden" width={1200} height={1600} loading="lazy" />
                <figcaption>
                  <strong>{contact.name}</strong>
                  <span><MapPin size={14}/> Guntur, India</span>
                </figcaption>
              </div>
            </figure>
            <div className="education-badge">
              <span className="dot pulse" />
              <span>
                {contact.degree}
                <br />
                <strong>{contact.college}</strong><br />{contact.graduation}
              </span>
            </div>
            <div className="training">
              {[
                { label: 'Earlier education', items: contact.earlierEducation },
                { label: 'Certifications & training', items: contact.training },
              ].map(({ label, items }) => (
                <details key={label}>
                  <summary>{label}</summary>
                  <ul>
                    {items.map(([title, provider]) => (
                      <li key={title}>{title} <span>{provider}</span></li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </div>

          <div className="about-copy reveal">
            <p className="about-lead">
              I’m {contact.name}, a {contact.role.toLowerCase()} building client websites and my own digital products.
            </p>
            <p>
              I’ve launched two web applications for clients since I started freelancing in February 2026. At Aishu Home Foods, I fixed sign-in, payment and stock issues during checkout testing. At Metechq, I built separate workspaces for clients and staff to share files and track milestones.
            </p>

            <p>I’m based in Guntur, Andhra Pradesh. Since October 2025, I’ve also been building my own products, including a photo gallery where wedding guests can find their pictures with a selfie.</p>
            <div className="skills-matrix">
              {[
                {
                  idx: '01',
                  title: 'Programming & frontend',
                  skills: ['Python', 'Java', 'JavaScript', 'TypeScript', 'DSA in Python', 'React', 'Next.js', 'Tailwind CSS', 'HTML', 'CSS'],
                },
                {
                  idx: '02',
                  title: 'Backend & databases',
                  skills: ['FastAPI', 'Spring Boot', 'Node.js', 'REST APIs', 'JWT', 'SQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Supabase', 'SQLite'],
                },
                {
                  idx: '03',
                  title: 'AI & cloud services',
                  skills: ['AI engineering', 'Prompt engineering', 'Amazon Rekognition', 'Amazon S3', 'CloudFront'],
                },
                {
                  idx: '04',
                  title: 'Testing & tools',
                  skills: ['pytest', 'JUnit', 'Vitest', 'API testing', 'Integration testing', 'Git', 'GitHub Actions', 'Docker Compose', 'AI-assisted tools'],
                },
              ].map((grp) => (
                <div className="skill-card" data-depth="skill" key={grp.idx}>
                  <div className="skill-card-top">
                    <span className="skill-num">{grp.idx}</span>
                    <h3>{grp.title}</h3>
                  </div>
                  <div className="skill-tags">
                    {grp.skills.map((s) => (
                      <span className="skill-chip" key={s}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-container">
            <div className="eyebrow">
              <span className="dot pulse" />
              Contact
            </div>
            <div className="contact-heading">
              <h2>
                Have something
                <br />
                in <em>mind?</em>
              </h2>
              <span className="contact-arrow" aria-hidden="true">
                ↗
              </span>
            </div>

            <div className="contact-bottom">
              <div className="contact-prompt">
                <p className="contact-lead">
                  Let’s talk about a role, a product,
                  <br />
                  or an ambitious idea worth building.
                </p>

                <div className="contact-actions-grid">
                  <a
                    className="contact-action-card" data-depth="contact"
                    href={`mailto:${contact.email}`}
                    aria-label={`Send email to ${contact.email}`}
                  >
                    <div className="contact-action-header">
                      <span className="contact-action-type">EMAIL DIRECTLY</span>
                      <span className="contact-action-arrow">↗</span>
                    </div>
                    <span className="contact-action-title">{contact.email}</span>
                    <span className="contact-action-sub">Open email client</span>
                  </a>

                  {contact.phoneUrl && <a
                    className="contact-action-card" data-depth="contact"
                    href={contact.phoneUrl}
                    aria-label={`Call ${contact.phoneDisplay}`}
                  >
                    <div className="contact-action-header">
                      <span className="contact-action-type">PHONE</span>
                      <span className="contact-action-arrow">↗</span>
                    </div>
                    <span className="contact-action-title">{contact.phoneDisplay}</span>
                    <span className="contact-action-sub">Call me</span>
                  </a>}

                  <a
                    className="contact-action-card" data-depth="contact"
                    href={contact.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="View GitHub profile"
                  >
                    <div className="contact-action-header">
                      <span className="contact-action-type">GITHUB PROFILE</span>
                      <span className="contact-action-arrow">↗</span>
                    </div>
                    <span className="contact-action-title">github.com/mani1715</span>
                    <span className="contact-action-sub">Repositories & commits</span>
                  </a>
                </div>
              </div>

              {(contact.linkedin || contact.resume) && (
                <div className="socials-group">
                  {contact.linkedin && (
                    <a
                      className="social-link"
                      href={contact.linkedin}
                      target="_blank"
                      rel="noreferrer"
                    >
                      LinkedIn ↗
                    </a>
                  )}
                  {contact.resume && (
                    <a
                      className="social-link"
                      href={contact.resume}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Résumé
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </Motion>
  );
}

export function ProjectDetail({ project }: { project: Project }) {
  const [selected, setSelected] = useState<number | null>(null);
  const galleryTrigger = useRef<HTMLButtonElement | null>(null);
  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const shot = selected === null ? null : project.screenshots[selected];

  const change = (direction: number) =>
    setSelected((current) =>
      current === null
        ? 0
        : (current + direction + project.screenshots.length) %
          project.screenshots.length
    );

  return (
    <Motion>
      <Header />
      <main id="main" className="detail-page">
        <section className="container detail-hero">
          <Link className="back-link" href="/#work">
            ← All projects
          </Link>
          <div className="detail-title">
            <span className="eyebrow">
              {project.category}
            </span>
            <h1>{project.name}</h1>
            <p className="detail-hero-summary">{project.summary}</p>
          </div>
          <div className="detail-toolbar">
            <div className="status-line">
              <span className="dot" />
              <span>{project.status}</span>
            </div>
            <ProjectLinks project={project} />
          </div>
          <button
            className="cover-button" data-depth="cover"
            aria-label={`Enlarge ${project.name} screenshot`}
            onClick={event => {
              galleryTrigger.current = event.currentTarget;
              setSelected(0);
            }}
          >
            <Preview shot={project.cover} eager />
          </button>
        </section>

        <section className="container detail-body">
          <aside className="detail-sidebar">
            <div className="sidebar-sticky">
              <span className="eyebrow">CASE STUDY NAVIGATION</span>
              <nav aria-label="Case study sections">
                <a href="#overview">Overview</a>
                <a href="#workflows">Features & status</a>
                <a href="#gallery">Gallery</a>
                <a href="#engineering">Engineering</a>
              </nav>
            </div>
          </aside>

          <div className="detail-content">
            <section id="overview" className="detail-section reveal">
              <span className="eyebrow">Overview</span>
              <h2>How it works.</h2>
              <p className="detail-lead">{project.overview}</p>
              <div className="note-grid">
                <div className="note-card">
                  <h3>Who it’s for</h3>
                  <p>{project.audience}</p>
                </div>
                <div className="note-card">
                  <h3>My contribution</h3>
                  <p>
                    {project.role ||
                      'Awaiting confirmation: personal responsibilities, implementation scope, and individual contributions.'}
                  </p>
                </div>
              </div>
            </section>

            <section id="workflows" className="detail-section reveal">
              <span className="eyebrow">Features</span>
              <h2>Features and progress.</h2>

              {project.workflows.length ? (
                <ol className="workflow-list">
                  {project.workflows.map((w, i) => {
                    const text = typeof w === 'string' ? w : w.title;
                    const chip = typeof w === 'string' ? 'Scope confirmed' : (w.statusChip || 'Documented');
                    return (
                      <li key={text}>
                        <span className="workflow-index">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="workflow-text">{text}</span>
                        <small className="workflow-status-chip">
                          {chip}
                        </small>
                      </li>
                    );
                  })}
                </ol>
              ) : (
                <div className="awaiting-box">
                  <span className="dot" />
                  <span>Workflow details will be added when confirmed.</span>
                </div>
              )}

              {project.planned && (
                <div className="roadmap-card">
                  <h3>Planned work</h3>
                  <div className="roadmap-items">
                    {project.planned.map((item) => (
                      <div className="roadmap-row" key={item}>
                        <span className="roadmap-bullet">↳</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>

            <section id="gallery" className="detail-section reveal">
              <span className="eyebrow">Gallery</span>
              <h2>Inside the product.</h2>

              <div className="gallery-grid">
                {project.screenshots.map((s, i) => (
                  <button
                    className={`gallery-item ${s.format}`} data-depth="gallery"
                    key={s.caption}
                    onClick={(event) => {
                      galleryTrigger.current = event.currentTarget;
                      setSelected(i);
                    }}
                    aria-label={`Open ${s.caption} (${s.format})`}
                  >
                    <Preview shot={s} />
                    <div className="gallery-item-footer">
                      <span className="gallery-caption">{s.caption}</span>
                      <span className="gallery-zoom-glyph">Enlarge</span>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            <section id="engineering" className="detail-section reveal">
              <span className="eyebrow">Behind the build</span>
              <h2>Engineering decisions.</h2>
              <div className="engineering-grid">
                <div className="eng-card">
                  <h3>Technology</h3>
                  <p>
                    {project.technologies.length
                      ? project.technologies.join(' · ')
                      : 'Awaiting confirmation: project-specific stack, architecture, and external services.'}
                  </p>
                </div>
                <div className="eng-card">
                  <h3>Challenges & decisions</h3>
                  <p>
                    {project.decisions ||
                      'Awaiting confirmation: technical constraints, trade-offs considered, and the rationale behind implementation choices.'}
                  </p>
                </div>
                <div className="eng-card">
                  <h3>Results & learnings</h3>
                  <p>
                    {project.results ||
                      'Results will be documented when supporting evidence is confirmed. No speculative outcome claims are made.'}
                  </p>
                </div>
              </div>

              <ProjectLinks project={project} />
            </section>
          </div>
        </section>

        <section className="container next-project-section">
          <span className="eyebrow">Next project</span>
          <Link className="next-project-card" data-depth="next" href={`/work/${next.slug}`}>
            <div>
              <span className="next-category">{next.category}</span>
              <h2>{next.shortName}</h2>
            </div>
            <div className="next-thumbnail"><Preview shot={next.cover} /></div>
            <ArrowUpRight className="next-arrow" aria-hidden="true"/>
          </Link>
        </section>
      </main>

      <Footer />

      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            galleryTrigger.current?.focus();
          }}
          className="gallery-dialog"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') change(1);
            if (e.key === 'ArrowLeft') change(-1);
          }}
        >
          <div className="dialog-header-custom">
            <div>
              <DialogTitle className="dialog-project-name">{project.name}</DialogTitle>
              <DialogDescription className="dialog-caption-meta" aria-live="polite">
                {shot?.caption} · Frame {selected !== null ? selected + 1 : 0} of{' '}
                {project.screenshots.length} ({shot?.format.toUpperCase()})
              </DialogDescription>
            </div>
          </div>

          {shot && (
            <div className="dialog-viewport">
              <button
                className="dialog-nav-arrow prev"
                onClick={() => change(-1)}
                aria-label="Previous image"
              >
                ‹
              </button>
              <a className="dialog-preview-wrapper" key={shot.src} href={shot.src} target="_blank" rel="noreferrer" aria-label="Open full-resolution screenshot in a new tab">
                <Preview shot={shot} eager />
              </a>
              <button
                className="dialog-nav-arrow next"
                onClick={() => change(1)}
                aria-label="Next image"
              >
                ›
              </button>
            </div>
          )}

          <div className="gallery-dialog-footer">
            <button className="text-link" onClick={() => change(-1)}>
              Previous
            </button>
            <div className="frame-indicators">
              {project.screenshots.map((_, idx) => (
                <button
                  key={idx}
                  className={`frame-dot ${idx === selected ? 'is-active' : ''}`}
                  onClick={() => setSelected(idx)}
                  aria-pressed={idx === selected}
                  aria-label={`Jump to frame ${idx + 1}`}
                />
              ))}
            </div>
            <button className="text-link" onClick={() => change(1)}>
              Next
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </Motion>
  );
}
