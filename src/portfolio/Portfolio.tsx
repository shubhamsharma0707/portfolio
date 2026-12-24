import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { email, projects } from '../content/projects';
import { BrandMark, Icon } from './Icon';
import { ProjectArt } from './ProjectArt';
import '../styles/portfolio.css';

const ProjectRibbon = lazy(() => import('./ProjectRibbon').then((module) => ({ default: module.ProjectRibbon })));

const sections = [
  { id: 'home', label: 'Home', tag: 'Devices' },
  { id: 'about', label: 'About', tag: 'Profile' },
  { id: 'skills', label: 'Skills', tag: 'Tools' },
  { id: 'projects', label: 'Projects', tag: 'Builds' },
  { id: 'work', label: 'Work', tag: 'Stack' },
  { id: 'activities', label: 'Activities', tag: 'Teams' },
  { id: 'contact', label: 'Contact', tag: 'Connect' },
];

const skills = [
  {
    icon: 'code',
    title: 'Frontend',
    text: 'Interfaces that stay clear on every screen.',
    tags: ['React', 'TypeScript', 'Vite'],
  },
  {
    icon: 'layers',
    title: 'Backend & data',
    text: 'Servers, APIs and the data layer behind them.',
    tags: ['Node.js', 'Express', 'Python', 'FastAPI', 'Socket.io', 'Firestore', 'Supabase Postgres'],
  },
  {
    icon: 'orbit',
    title: 'AI systems',
    text: 'Agents that divide a task and work together.',
    tags: ['Multi-agent systems', 'Claude API tool use', 'Ollama'],
  },
];

const work = [
  {
    icon: 'code',
    title: 'Full-stack development',
    text: 'Building applications from the interface through the server and data layer.',
    tags: ['React', 'Node.js', 'FastAPI'],
  },
  {
    icon: 'orbit',
    title: 'Multi-agent AI systems',
    text: 'Designing systems where agents divide tasks and work together.',
    tags: ['RISHI', 'VAYA'],
  },
  {
    icon: 'layers',
    title: 'Web studio',
    text: 'Co-founder and lead developer at Direct Dine, where clients preview site styles for their industry.',
    tags: ['Direct Dine', 'React', 'Node.js', 'Vite'],
  },
];

function useCurrentSection() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      let index = 0;
      sections.forEach((section, i) => {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top <= window.innerHeight * 0.4) index = i;
      });
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
        index = sections.length - 1;
      }
      setActive(index);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);
  return active;
}

function Header({ active }: { active: number }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="portfolio-header">
      <div className="header-shell">
        <a
          className="portfolio-brand"
          href="#home"
          onClick={() => setMenuOpen(false)}
          aria-label="Shubham Sharma, home"
        >
          <BrandMark />
          <span>Shubham Sharma</span>
        </a>
        <nav className={'portfolio-nav' + (menuOpen ? ' open' : '')} aria-label="Main navigation">
          {sections.slice(1, 6).map((section, i) => (
            <a
              key={section.id}
              href={'#' + section.id}
              aria-current={active === i + 1 ? 'location' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {section.label}
            </a>
          ))}
          <a className="plain-nav-link" href="/plain" onClick={() => setMenuOpen(false)}>
            Plain version
          </a>
          <a className="studio-nav-link" href="/studio" onClick={() => setMenuOpen(false)}>
            Studio
          </a>
          <a className="mobile-contact" href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>
        </nav>
        <a className="header-contact" href="#contact" aria-label="Contact">
          <span>Contact</span>
          <Icon name="diagonal" width={15} height={15} />
        </a>
        <button
          className="menu-toggle"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  );
}

function SectionHeading({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="section-heading">
      <div className="section-kicker">
        <span />
        {label}
      </div>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

function ProjectExplorer({
  selected,
  setSelected,
}: {
  selected: number;
  setSelected: (index: number) => void;
}) {
  const swipeStart = useRef<number | null>(null);
  const didSwipe = useRef(false);
  const project = projects[selected];

  function select(index: number) {
    setSelected((index + projects.length) % projects.length);
  }

  return (
    <div className="project-explorer">
      <div className="project-tabs" role="group" aria-label="Choose a project">
        {projects.map((item, index) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={selected === index}
            onClick={() => select(index)}
            onKeyDown={(event) => {
              if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
                event.preventDefault();
                const next = (index + (event.key === 'ArrowRight' ? 1 : -1) + projects.length) % projects.length;
                select(next);
                (event.currentTarget.parentElement?.children[next] as HTMLElement | undefined)?.focus();
              }
            }}
          >
            {item.name}
          </button>
        ))}
      </div>
      <article
        className="project-feature"
        onPointerDown={(event) => {
          didSwipe.current = false;
          if (event.button !== 0 || (event.target as Element).closest('a, button')) return;
          swipeStart.current = event.clientX;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerUp={(event) => {
          if (swipeStart.current === null) return;
          const distance = swipeStart.current - event.clientX;
          if (Math.abs(distance) > 55) {
            didSwipe.current = true;
            select(selected + (distance > 0 ? 1 : -1));
          }
          swipeStart.current = null;
        }}
        onPointerCancel={() => {
          swipeStart.current = null;
        }}
        onClickCapture={(event) => {
          if (didSwipe.current) {
            event.preventDefault();
            event.stopPropagation();
            didSwipe.current = false;
          }
        }}
      >
        <div className="project-visual" key={project.id + '-visual'}>
          <ProjectArt id={project.id} />
        </div>
        <div className="project-info" key={project.id + '-info'}>
          <div className="project-count">
            Project {String(selected + 1).padStart(2, '0')} <span>/</span> {String(projects.length).padStart(2, '0')}
          </div>
          <h3>{project.name}</h3>
          <p>{project.lead}</p>
          {project.detail && <p className="project-detail">{project.detail}</p>}
          {project.stack && (
            <div className="project-tags">
              {project.stack.split(', ').map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          )}
          {project.links && project.links.length > 0 && (
            <div className="project-actions">
              {project.links.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                  <Icon name="diagonal" width={14} height={14} />
                </a>
              ))}
            </div>
          )}
        </div>
      </article>
      <div className="explorer-footer">
        <a href="/experience">
          Explore the message experience <Icon name="arrow" width={15} height={15} />
        </a>
        <div className="explorer-controls">
          <button type="button" aria-label="Previous project" onClick={() => select(selected - 1)}>
            <Icon name="arrow" className="reverse" width={17} height={17} />
          </button>
          <button type="button" aria-label="Next project" onClick={() => select(selected + 1)}>
            <Icon name="arrow" width={17} height={17} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Portfolio({ transitionIn = false }: { transitionIn?: boolean } = {}) {
  const active = useCurrentSection();
  const [copyStatus, setCopyStatus] = useState('');
  const [selected, setSelected] = useState(0);
  const [showProjectRibbon, setShowProjectRibbon] = useState(() => window.matchMedia('(min-width: 761px)').matches);
  const [showBackgroundVideo, setShowBackgroundVideo] = useState(() =>
    window.matchMedia('(min-width: 761px) and (prefers-reduced-motion: no-preference)').matches,
  );

  useEffect(() => {
    const media = window.matchMedia('(min-width: 761px)');
    const update = () => setShowProjectRibbon(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 761px) and (prefers-reduced-motion: no-preference)');
    const update = () => setShowBackgroundVideo(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus('Email copied.');
    } catch {
      setCopyStatus('Email: ' + email);
    }
  }

  const currentMeta = sections[active] ?? sections[0];
  const currentNum = String(active + 1).padStart(2, '0');

  return (
    <div className={'portfolio-app' + (transitionIn ? ' portfolio-app--enter' : '')}>
      {showBackgroundVideo && (
        <video className="bg-video" src="/background.mp4" autoPlay muted loop playsInline aria-hidden="true" />
      )}
      <Header active={active} />
      <main>
        <section id="home" className="portfolio-hero" data-space-scene>
          <div className="hero-inner page-shell">
            <div className="hero-copy">
              <div className="hero-kicker">
                <span className="kicker-dot" />
                Developer portfolio
              </div>
              <h1>
                Shubham <span>Sharma</span>
              </h1>
              <p className="hero-role">Full-stack developer &amp; AI builder</p>
              <p className="hero-description">
                I build full-stack applications and multi-agent AI systems. Explore the projects and ideas I’ve brought
                to life.
              </p>
              <div className="hero-actions">
                <a className="primary-action" href="#projects">
                  Explore projects <Icon name="arrow" width={17} height={17} />
                </a>
                <a className="quiet-action" href="#about">
                  About me
                </a>
              </div>
            </div>
            <div className="hero-bottom">
              <a href="#about" className="scroll-cue">
                <span>
                  <Icon name="down" width={16} height={16} />
                </span>
                Scroll to explore
              </a>
              <div className="scene-caption" aria-label={`Section ${active + 1} of ${sections.length}`}>
                <div className="scene-bars">
                  {sections.map((section, i) => (
                    <a
                      href={'#' + section.id}
                      key={section.id}
                      className={active === i ? 'selected' : ''}
                      aria-label={'Go to ' + section.label}
                    />
                  ))}
                </div>
                <span>{currentMeta.tag}</span>
                <b>
                  {currentNum} / {String(sections.length).padStart(2, '0')}
                </b>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="portfolio-section about-section" data-space-scene>
          <div className="page-shell">
            <div className="section-narrow">
              <SectionHeading label="About me" title="A builder across code and AI.">
                I’m Shubham Sharma, a full-stack developer working on applications and multi-agent AI systems. I enjoy
                turning complex ideas into useful products.
              </SectionHeading>
              <div className="about-facts">
                <div className="fact-card">
                  <span className="fact-icon">
                    <Icon name="book" width={19} height={19} />
                  </span>
                  <div>
                    <h3>Education</h3>
                    <p>Newton School of Technology</p>
                    <small>Rishihood University</small>
                  </div>
                </div>
                <div className="fact-card">
                  <span className="fact-icon">
                    <Icon name="award" width={19} height={19} />
                  </span>
                  <div>
                    <h3>Achievement</h3>
                    <p>2× hackathon winner</p>
                    <small>First place at Caffeine and Code</small>
                  </div>
                </div>
              </div>
              <div className="about-actions">
                <a className="primary-action" href="/about.html">
                  Explore About <Icon name="arrow" width={17} height={17} />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="portfolio-section skills-section" data-space-scene>
          <div className="page-shell">
            <div className="section-narrow">
              <SectionHeading label="Skills" title="The tools I build with.">
                The stack behind the projects on this site.
              </SectionHeading>
              <div className="skills-grid">
                {skills.map((group) => (
                  <article className="skill-card" key={group.title}>
                    <span className="fact-icon">
                      <Icon name={group.icon} width={19} height={19} />
                    </span>
                    <h3>{group.title}</h3>
                    <p>{group.text}</p>
                    <div className="project-tags">
                      {group.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="portfolio-section projects-section" data-space-scene>
          <div className="page-shell">
            <SectionHeading label="Selected projects" title="Explore the projects.">
              A collection of applications, AI systems and team projects.
            </SectionHeading>
            {showProjectRibbon && (
              <Suspense fallback={null}>
                <ProjectRibbon onSelect={setSelected} />
              </Suspense>
            )}
            <ProjectExplorer selected={selected} setSelected={setSelected} />
          </div>
        </section>

        <section id="work" className="portfolio-section work-section" data-space-scene>
          <div className="page-shell">
            <div className="section-narrow">
              <SectionHeading label="Work" title="What I work on.">
                From full-stack products to agent systems and client websites.
              </SectionHeading>
              <div className="work-list">
                {work.map((item, index) => (
                  <article className="work-row" key={item.title}>
                    <span className="fact-icon">
                      <Icon name={item.icon} width={19} height={19} />
                    </span>
                    <div>
                      <div className="work-title">
                        <h3>{item.title}</h3>
                        <small>0{index + 1}</small>
                      </div>
                      <p>{item.text}</p>
                      <div className="project-tags">
                        {item.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="activities" className="portfolio-section activities-section" data-space-scene>
          <div className="page-shell">
            <div className="section-narrow">
              <SectionHeading label="Extracurricular" title="Beyond the code.">
                Hackathons and team projects have shaped how I build and collaborate.
              </SectionHeading>
              <div className="activity-list">
                <article className="activity-card">
                  <span className="fact-icon">
                    <Icon name="award" width={19} height={19} />
                  </span>
                  <div>
                    <h3>Hackathons</h3>
                    <p>2× hackathon winner, including first place at Caffeine and Code with team Prayas.</p>
                  </div>
                </article>
                <article className="activity-card">
                  <span className="fact-icon">
                    <Icon name="people" width={19} height={19} />
                  </span>
                  <div>
                    <h3>Team collaboration</h3>
                    <p>Built DocSentry with a team of four and collaborated on Dineo Campus.</p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="portfolio-section contact-section" data-space-scene>
          <div className="page-shell">
            <div className="section-narrow">
              <SectionHeading label="Contact" title="Let’s connect.">
                Have a project or opportunity in mind? Send me a message.
              </SectionHeading>
              <div className="contact-actions">
                <a className="primary-action" href={'mailto:' + email}>
                  <Icon name="mail" width={17} height={17} />
                  Email Shubham <Icon name="diagonal" width={15} height={15} />
                </a>
                <button type="button" className="quiet-action" onClick={copyEmail}>
                  <Icon name="copy" width={16} height={16} />
                  Copy email
                </button>
              </div>
              <p className="copy-status" aria-live="polite">
                {copyStatus}
              </p>
              <div className="social-links">
                <a href="https://github.com/shubhamsharma0707" target="_blank" rel="noreferrer">
                  <Icon name="github" width={18} height={18} />
                  GitHub <Icon name="diagonal" width={13} height={13} />
                </a>
                <a href="https://linkedin.com/in/shubham-sharma-9247393aa" target="_blank" rel="noreferrer">
                  <Icon name="linkedin" width={18} height={18} />
                  LinkedIn <Icon name="diagonal" width={13} height={13} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <div className={'floating-scene-indicator' + (active > 0 ? ' visible' : '')} aria-hidden="true">
        <div className="scene-bars">
          {sections.map((section, i) => (
            <a href={'#' + section.id} key={section.id} className={active === i ? 'selected' : ''} tabIndex={-1} />
          ))}
        </div>
        <b>{currentNum}</b>
      </div>

      <footer className="portfolio-footer">
        <div className="page-shell footer-inner">
          <a className="portfolio-brand" href="#home">
            <BrandMark size={26} />
            <span>Shubham Sharma</span>
          </a>
          <div>
            <a href="/plain">Plain version</a>
            <a href="/experience">Message experience</a>
            <a href="#home">
              Back to top <Icon name="down" className="up" width={14} height={14} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
