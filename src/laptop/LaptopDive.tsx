import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { email, projects } from '../content/projects';
import '../styles/laptop.css';

const CF = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/';
const HX = (u: string) =>
  'https://images.higgs.ai/?default=1&output=webp&url=' + encodeURIComponent(u) + '&w=2048&q=85';

const ASSETS = {
  plate: '/hero-bg.jpg',
  cut: '/hero-avatar.png',
  badge:
    'https://images.higgs.ai/?default=1&output=webp&url=' +
    encodeURIComponent(CF + 'hf_20261111_001143_65c037e6-0768-4b12-9f17-17be132ce16b.png') +
    '&w=1200&q=85',
};

// Avatar pose PNGs. If a pose file is missing, the idle avatar stays in place.
const AVATAR_POSES = {
  idle: '/hero-avatar.png',
  windup: '/avatar-windup.png',
  throw: '/avatar-throw.png',
  watch: '/avatar-watch.png',
} as const;

type AvatarPose = keyof typeof AVATAR_POSES;

const SPEED_LINES = [
  { a: 18, r: 170, d: 0 },
  { a: 46, r: 220, d: 40 },
  { a: 74, r: 190, d: 80 },
  { a: 104, r: 250, d: 20 },
  { a: 132, r: 180, d: 90 },
  { a: 160, r: 230, d: 50 },
  { a: 188, r: 200, d: 10 },
  { a: 216, r: 240, d: 70 },
  { a: 244, r: 185, d: 30 },
  { a: 272, r: 215, d: 60 },
  { a: 300, r: 195, d: 100 },
  { a: 330, r: 235, d: 45 },
];

type TicketChapter = {
  id: string;
  title: string;
  rows: [string, string, string];
  key: string;
  text: string;
  sectionId: string;
  projectTab?: string;
  links?: { label: string; href: string }[];
};

const chapters: TicketChapter[] = [
  {
    id: 'overview',
    title: 'SHUBHAM',
    rows: ['FULL-STACK & AI', 'RISHIHOOD UNIV.', '2026'],
    key: '// live portfolio',
    text: '— scroll inside the laptop to explore the full site, projects and work.',
    sectionId: 'home',
  },
  {
    id: 'about',
    title: 'ABOUT ME',
    rows: ['NEWTON SCHOOL OF TECH', '2× HACKATHON WINNER', 'DEVELOPER'],
    key: '// about',
    text: '— full-stack developer and AI builder turning complex ideas into practical products.',
    sectionId: 'about',
  },
  {
    id: 'skills',
    title: 'SKILLS',
    rows: ['REACT · NODE.JS', 'PYTHON · FASTAPI', 'AI AGENTS'],
    key: '// skills',
    text: '— React, Node.js, Express, Python, FastAPI, Firestore, Supabase and multi-agent AI systems.',
    sectionId: 'skills',
  },
  ...projects.map((p): TicketChapter => ({
    id: p.id,
    title: p.name.toUpperCase(),
    rows: [
      p.stack ? p.stack.split(',')[0].toUpperCase() : 'PROJECT',
      p.id === 'office-hours'
        ? '1ST PLACE · PRAYAS'
        : p.id === 'direct-dine'
          ? 'CO-FOUNDER & LEAD'
          : p.id === 'docsentry' || p.id === 'dineo'
            ? 'TEAM PROJECT'
            : 'FULL-STACK / AI',
      'PORTFOLIO',
    ],
    key: '// ' + p.name.toLowerCase(),
    text: '— ' + p.lead.charAt(0).toLowerCase() + p.lead.slice(1),
    sectionId: 'projects',
    projectTab: p.name,
    links: p.links,
  })),
  {
    id: 'work',
    title: 'WORK & FOCUS',
    rows: ['FULL-STACK APPS', 'MULTI-AGENT AI', 'WEB STUDIO'],
    key: '// work',
    text: '— React, Node.js, FastAPI, multi-agent systems, and client web work at Direct Dine.',
    sectionId: 'work',
  },
  {
    id: 'contact',
    title: 'LET’S CONNECT',
    rows: ['EMAIL · GITHUB', 'LINKEDIN', 'OPEN TO WORK'],
    key: '// contact',
    text: '— have a project or opportunity in mind? Send a message or open the full site.',
    sectionId: 'contact',
  },
];

function BadgeMarkup({ isMobile = false }: { isMobile?: boolean }) {
  return (
    <div className={isMobile ? 'badge' : 'badge pre'} aria-hidden={isMobile ? true : undefined}>
      <img src={ASSETS.badge} alt="" decoding="async" />
      <div className="card">
        <h4>
          DEVELOPER
          <br />
          CARD
        </h4>
        <div className="yr">2026</div>
        <div className="role">FULL-STACK // AI BUILDER</div>
        <div className="ph" />
        <div className="row">
          <span>NAME</span>
          <b>Shubham Sharma</b>
        </div>
        <div className="row">
          <span>FOCUS</span>
          <b>FULL-STACK &amp; AI</b>
        </div>
        <div className="row">
          <span>GH</span>
          <b>SHUBHAMSHARMA0707</b>
        </div>
        <div className="row">
          <span>EMAIL</span>
          <b>CLASHSHARMA0707</b>
        </div>
      </div>
      {!isMobile && <div className="hit" />}
    </div>
  );
}

export default function LaptopDive({ onPortfolioOpen }: { onPortfolioOpen?: () => void } = {}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const plateRef = useRef<HTMLImageElement>(null);
  const cutRef = useRef<HTMLImageElement>(null);
  const wmRef = useRef<SVGSVGElement>(null);
  const scriptRef = useRef<HTMLDivElement>(null);
  const badgeWrapRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);
  const throwRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const ticketRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLDivElement>(null);
  const mBadgeRef = useRef<HTMLDivElement>(null);
  const heroCopyRef = useRef<HTMLDivElement>(null);

  const [isCase, setIsCase] = useState(false);
  const [chapterIdx, setChapterIdx] = useState(0);
  const [popover, setPopover] = useState<'about' | 'contact' | null>(null);
  const [copyStatus, setCopyStatus] = useState('');
  const [iframeSrc, setIframeSrc] = useState<string | null>(null);

  // Refs for imperative animation state (mirrors new.md exactly)
  const modeRef = useRef<'hero' | 'case'>('hero');
  const busyRef = useRef(false);
  const chapterRef = useRef(0);
  const swayAnimRef = useRef<Animation | null>(null);
  const wheelLockRef = useRef(0);
  const topOverscrollRef = useRef(0);
  const popoverOpenRef = useRef(false);
  popoverOpenRef.current = popover !== null;

  const currentChapter = chapters[chapterIdx] ?? chapters[0];

  useEffect(() => {
    document.documentElement.classList.add('laptop-mode', 'laptop-js');
    document.body.classList.add('laptop-mode');

    const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = () => window.innerWidth <= 820;

    let disposed = false;

    const frame = frameRef.current!;
    const stage = stageRef.current!;
    const plate = plateRef.current!;
    const cut = cutRef.current!;
    const wm = wmRef.current!;
    const script = scriptRef.current!;
    const badgeEl = frame.querySelector<HTMLElement>('.badge')!;
    const badgeHit = frame.querySelector<HTMLElement>('.badge .hit');
    const laptopEl = frame.querySelector<HTMLElement>('.laptop3d')!;
    const throwEl = throwRef.current!;
    const screen = screenRef.current!;
    const flash = flashRef.current!;
    const ticket = ticketRef.current!;
    const desc = descRef.current!;
    const heroCopy = heroCopyRef.current;

    const tags = Array.from(document.querySelectorAll<HTMLElement>('.ui .tag'));
    const hint = document.querySelector<HTMLElement>('.ui .scroll-hint');

    const DEFAULT_EASE = 'cubic-bezier(.2,.8,.2,1)';

    // Avatar pose PNGs: only switch to a pose when its file has loaded
    const poseOk: Record<AvatarPose, boolean> = { idle: true, windup: false, throw: false, watch: false };
    (Object.keys(AVATAR_POSES) as AvatarPose[]).forEach((name) => {
      if (name === 'idle') return;
      const im = new Image();
      im.onload = () => {
        poseOk[name] = true;
      };
      im.src = AVATAR_POSES[name];
    });
    function setPose(name: AvatarPose) {
      if (!poseOk[name]) return;
      const src = AVATAR_POSES[name];
      if (cut.getAttribute('src') !== src) cut.setAttribute('src', src);
    }

    function getDescChildren() {
      return Array.from(desc.children) as HTMLElement[];
    }

    function fitHero(x: number, y: number, s: number) {
      const W = window.innerWidth;
      const H = window.innerHeight;
      const vl = Math.max(0, -x / s);
      const vr = Math.min(1440, (W - x) / s);
      const pad = 18 / s;

      wm.style.left = vl + 0.6 * pad + 'px';
      wm.style.width = vr - vl - 1.2 * pad + 'px';

      badgeEl.style.left = Math.min(986, vr - pad - 417) + 'px';
      const vb = Math.min(810, (H - y) / s);
      badgeEl.style.top = Math.min(-165, vb - 56 / s - 935) + 'px';

      script.style.left = vl + pad + 70 + 'px';
    }

    function pose(mode: 'hero' | 'case') {
      const W = window.innerWidth;
      const H = window.innerHeight;
      let s: number;
      let x: number;
      let y: number;

      if (isMobile()) {
        frame.classList.remove('d-fade');
        frame.classList.add('m-fade');
        const mbs = (W * 0.27) / 582;
        document.documentElement.style.setProperty('--mbs', String(mbs));
        const th = ticket.offsetHeight || 150;
        document.documentElement.style.setProperty('--th', th + 'px');

        if (mode === 'hero') {
          s = Math.min(W / 650, (0.62 * H) / 810);
          x = W / 2 - 805 * s;
          y = H - 790 * s;
        } else {
          const navH = 0.022 * H + 42 + 22;
          const descH = desc.offsetHeight || 60;
          const uiBottom = 56 + th + 14 + Math.max(60, descH) + 12;
          s = Math.min((W - 24) / 905, Math.max(0.2, (H - navH - uiBottom) / (762 - 95)));
          x = W / 2 - 720 * s;
          y = H - navH - 762 * s;
        }
      } else {
        frame.classList.remove('m-fade');
        frame.classList.add('d-fade');
        const cover = Math.max(W / 1440, H / 810);
        const u = Math.min(W / 1440, H / 900);

        if (mode === 'hero') {
          s = cover;
          x = (W - 1440 * s) / 2;
          y = 0;
          fitHero(x, y, s);
        } else {
          const top = 66 * u;
          const fit = (H - top - 28 * u) / (762 - 79);
          if (fit >= cover) {
            s = cover;
            y = Math.min(0, Math.max(H - 810 * s, top - 79 * s));
          } else {
            s = fit;
            y = top - 79 * fit;
          }
          x = (W - 1440 * s) / 2;
        }
      }

      return { x, y, s };
    }

    function place(mode: 'hero' | 'case') {
      const p = pose(mode);
      frame.style.transform = `translate(${p.x}px, ${p.y}px) scale(${p.s})`;
      const isC = mode === 'case';
      frame.classList.toggle('m-case', isC);
      stage.classList.toggle('m-case', isC);
    }

    function startSway() {
      if (RM) return;
      swayAnimRef.current?.cancel();
      swayAnimRef.current = badgeEl.animate(
        [{ transform: 'rotate(-1.1deg)' }, { transform: 'rotate(1.1deg)' }],
        { duration: 3200, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' },
      );
    }

    function handleBadgeHover() {
      if (RM || modeRef.current !== 'hero' || busyRef.current) return;
      badgeEl.animate(
        [
          { transform: 'rotate(0deg)' },
          { transform: 'rotate(-6deg)' },
          { transform: 'rotate(4deg)' },
          { transform: 'rotate(-2deg)' },
          { transform: 'rotate(0deg)' },
        ],
        { duration: 1400, easing: 'ease-out', composite: 'add' },
      );
    }
    badgeHit?.addEventListener('pointerenter', handleBadgeHover);

    // Entrance sequence (runs once!)
    let entered = false;
    function revealAllStatic() {
      document.querySelectorAll('.pre').forEach((el) => {
        (el as HTMLElement).style.opacity = '1';
      });
    }

    function runEntrance() {
      if (entered || disposed) return;
      entered = true;
      frame.setAttribute('data-in', '1');

      if (RM) {
        revealAllStatic();
        return;
      }

      tags.forEach((tag, i) => {
        tag.animate(
          [
            { opacity: 0, transform: 'translateY(-40px) rotate(-4deg)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 700, delay: 120 + i * 80, easing: 'cubic-bezier(.3,1.5,.5,1)', fill: 'both' },
        );
      });

      wm.animate(
        [
          { opacity: 0, transform: 'translateY(60px)', clipPath: 'inset(100% 0 0 0)' },
          { opacity: 1, transform: 'translateY(0)', clipPath: 'inset(0 0 0 0)' },
        ],
        { duration: 1100, delay: 260, easing: DEFAULT_EASE, fill: 'both' },
      );

      script.animate(
        [
          { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
          { opacity: 1, clipPath: 'inset(0 0 0 0)' },
        ],
        { duration: 900, delay: 1050, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'both' },
      );

      const drop = badgeEl.animate(
        [
          { opacity: 0, transform: 'translateY(-120%) rotate(8deg)', offset: 0 },
          { opacity: 1, transform: 'translateY(0) rotate(-3deg)', offset: 0.6 },
          { opacity: 1, transform: 'translateY(0) rotate(1.6deg)', offset: 0.8 },
          { opacity: 1, transform: 'translateY(0) rotate(0deg)', offset: 1 },
        ],
        { duration: 1500, delay: 700, easing: DEFAULT_EASE, fill: 'both' },
      );
      drop.onfinish = () => {
        badgeEl.style.opacity = '1';
        if (modeRef.current === 'hero') startSway();
      };

      hint?.animate([{ opacity: 0 }, { opacity: 0.85 }], {
        duration: 600,
        delay: 1800,
        easing: DEFAULT_EASE,
        fill: 'both',
      });

      heroCopy?.animate(
        [
          { opacity: 0, transform: 'translateY(24px)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 800, delay: 520, easing: DEFAULT_EASE, fill: 'both' },
      );

      // Reveal mobile copies cleanly
      document.querySelectorAll('.m-only .pre').forEach((el) => {
        (el as HTMLElement).animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 700,
          delay: 300,
          fill: 'both',
        });
      });
    }

    // Trigger entrance once fonts + plate resolve (capped at 2.5s + 4s failsafe)
    const platePromise = new Promise<void>((resolve) => {
      if (plate.complete) resolve();
      else {
        plate.addEventListener('load', () => resolve(), { once: true });
        plate.addEventListener('error', () => resolve(), { once: true });
      }
    });
    const capPromise = new Promise<void>((resolve) => setTimeout(resolve, 2500));
    const failsafe = setTimeout(runEntrance, 4000);
    Promise.race([Promise.all([document.fonts.ready, platePromise]), capPromise]).then(() => {
      requestAnimationFrame(runEntrance);
    });

    place('hero');

    // Sync embedded portfolio iframe scroll & tab clicks
    function syncIframeChapter(idx: number) {
      const ch = chapters[idx];
      const win = iframeRef.current?.contentWindow;
      const doc = iframeRef.current?.contentDocument;
      if (!ch || !win || !doc) return;

      const sec = doc.getElementById(ch.sectionId);
      if (sec) {
        sec.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
      }
      if (ch.projectTab) {
        const btns = Array.from(doc.querySelectorAll<HTMLButtonElement>('.project-tabs button'));
        const target = btns.find((b) => b.textContent?.trim() === ch.projectTab);
        target?.click();
      }
    }

    function playFlash(peak = 0.55, dur = 600) {
      if (RM) return;
      flash.animate([{ opacity: 0 }, { opacity: peak, offset: 0.2 }, { opacity: 0 }], {
        duration: dur,
        easing: 'ease-out',
      });
    }

    function caseIn(delayBase = 150) {
      if (RM) {
        ticket.style.opacity = '1';
        getDescChildren().forEach((el) => (el.style.opacity = '1'));
        return;
      }
      ticket.animate(
        [
          { opacity: 0, transform: 'translateY(-60px) rotate(-6deg)', offset: 0 },
          { opacity: 1, transform: 'translateY(6px) rotate(1.2deg)', offset: 0.7 },
          { opacity: 1, transform: 'none', offset: 1 },
        ],
        { duration: 800, delay: delayBase, easing: DEFAULT_EASE, fill: 'both' },
      );
      getDescChildren().forEach((el, k) => {
        el.animate(
          [
            { opacity: 0, transform: 'translateY(14px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 600, delay: delayBase + 100 + k * 70, easing: DEFAULT_EASE, fill: 'both' },
        );
      });
    }

    function caseOut() {
      if (RM) {
        ticket.style.opacity = '0';
        getDescChildren().forEach((el) => (el.style.opacity = '0'));
        return;
      }
      ticket.animate(
        [
          { opacity: 1, transform: 'none' },
          { opacity: 0, transform: 'translateY(-40px) rotate(4deg)' },
        ],
        { duration: 380, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' },
      );
      getDescChildren().forEach((el, k) => {
        el.animate(
          [
            { opacity: 1, transform: 'none' },
            { opacity: 0, transform: 'translateY(-10px)' },
          ],
          { duration: 300, delay: k * 40, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' },
        );
      });
    }

    function arriveCase() {
      modeRef.current = 'case';
      setIsCase(true);
      document.body.classList.add('is-case');
      setIframeSrc('/portfolio');
      chapterRef.current = 0;
      setChapterIdx(0);

      plate.getAnimations().forEach((a) => a.cancel());
      cut.getAnimations().forEach((a) => a.cancel());
      plate.style.visibility = 'hidden';
      cut.style.visibility = 'hidden';
      laptopEl.classList.remove('slow', 'landing', 'leaving', 'emerging');
      laptopEl.classList.add('screen-on');
      frame.classList.remove('throwing', 'bursting');
      throwEl.style.opacity = '0';
      playFlash(0.35, 500);
      caseIn(150);

      setTimeout(() => {
        busyRef.current = false;
        document.body.classList.remove('busy');
        frame.classList.remove('glide');
        // Refresh mobile ticket height measurements
        if (isMobile()) place('case');
      }, RM ? 0 : 500);

      // Once the lid is open, hand off to the portfolio as the full-screen page.
      setTimeout(() => onPortfolioOpen?.(), RM ? 0 : 700);
    }

    function toCase() {
      if (busyRef.current || modeRef.current === 'case') return;
      setPopover(null);
      busyRef.current = true;
      document.body.classList.add('busy');
      void import('../portfolio/Portfolio');

      // Load the portfolio while the laptop lid opens
      setIframeSrc('/portfolio');

      // Fade the hero copy away
      if (!RM) {
        wm.animate(
          [
            { opacity: 1, transform: 'translateY(0)' },
            { opacity: 0, transform: 'translateY(-40px)' },
          ],
          { duration: 320, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' },
        );
        script.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 280,
          easing: 'cubic-bezier(.5,0,.75,0)',
          fill: 'forwards',
        });
        heroCopy?.animate(
          [
            { opacity: 1, transform: 'none' },
            { opacity: 0, transform: 'translateY(-24px)' },
          ],
          { duration: 300, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' },
        );
        swayAnimRef.current?.cancel();
        badgeEl.animate(
          [
            { opacity: 1, transform: 'translateY(0) rotate(0deg)' },
            { opacity: 0, transform: 'translateY(-110%) rotate(-6deg)' },
          ],
          { duration: 320, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' },
        );
      } else {
        wm.style.opacity = '0';
        script.style.opacity = '0';
        badgeEl.style.opacity = '0';
        if (heroCopy) heroCopy.style.opacity = '0';
      }

      if (RM) {
        cut.style.opacity = '0';
        place('case');
        laptopEl.classList.add('centered', 'open', 'show');
        arriveCase();
        return;
      }

      frame.classList.remove('throwing', 'bursting');
      throwEl.style.opacity = '0';

      // Action shot, part 1: the avatar winds up and leans back
      cut.getAnimations().forEach((a) => a.cancel());
      cut.animate(
        [
          { transform: 'translate(0px, 0px) rotate(0deg) scale(1)', opacity: 1, offset: 0, easing: 'cubic-bezier(.25,.8,.3,1)' },
          { transform: 'translate(22px, 14px) rotate(7deg) scale(0.98)', opacity: 1, offset: 0.2, easing: 'cubic-bezier(.16,.9,.3,1)' },
          { transform: 'translate(-34px, 10px) rotate(-5deg) scale(1.04)', opacity: 1, offset: 0.5 },
          { transform: 'translate(-34px, 10px) rotate(-5deg) scale(1.04)', opacity: 1, offset: 0.62, easing: 'ease-in' },
          { transform: 'translate(-4px, 0px) rotate(-1deg) scale(1)', opacity: 0, offset: 0.95 },
          { transform: 'translate(-4px, 0px) rotate(-1deg) scale(1)', opacity: 0, offset: 1 },
        ],
        { duration: 1050, delay: 60, fill: 'forwards' },
      );
      setPose('windup');

      // Camera push-in with a hand-held shake as the throw hits
      plate.getAnimations().forEach((a) => a.cancel());
      plate.animate(
        [
          { transform: 'scale(1) translate(0, 0)' },
          { transform: 'scale(1.08) translate(0, 0)' },
        ],
        { duration: 900, delay: 80, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' },
      );

      // Action shot, part 2: the avatar snaps forward and throws the laptop at the viewer
      setTimeout(
        () => {
          if (disposed) return;
          setPose('throw');
          frame.classList.add('throwing');
          throwEl.style.opacity = '1';
          throwEl.getAnimations().forEach((a) => a.cancel());
          throwEl.animate(
            [
              { transform: 'translate(-50%, -50%) translate(0px, 0px) rotate(-6deg) rotateY(0deg) scale(1)', opacity: 1, offset: 0 },
              { transform: 'translate(-50%, -50%) translate(30px, -18px) rotate(18deg) rotateY(-30deg) scale(2.1)', opacity: 1, offset: 0.55 },
              { transform: 'translate(-50%, -50%) translate(60px, -30px) rotate(42deg) rotateY(-62deg) scale(5.5)', opacity: 1, offset: 0.86 },
              { transform: 'translate(-50%, -50%) translate(80px, -36px) rotate(60deg) rotateY(-80deg) scale(11)', opacity: 0, offset: 1 },
            ],
            { duration: 560, easing: 'cubic-bezier(.22,.6,.3,1)', fill: 'forwards' },
          );
        },
        RM ? 0 : 440,
      );

      // Action shot, part 3: flash and shock ring — the laptop bursts out of the screen
      setTimeout(
        () => {
          if (disposed) return;
          playFlash(0.85, 420);
          frame.classList.remove('throwing');
          frame.classList.add('bursting');
          setPose('watch');
          throwEl.style.opacity = '0';
          throwEl.getAnimations().forEach((a) => a.cancel());
          laptopEl.classList.remove('centered', 'landing', 'slow', 'leaving');
          laptopEl.classList.add('show', 'emerging');
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              if (disposed) return;
              laptopEl.classList.remove('emerging');
              laptopEl.classList.add('centered', 'landing');
            });
          });
        },
        RM ? 0 : 1010,
      );

      // Glide the camera to the case framing while the laptop flies in
      setTimeout(
        () => {
          if (disposed) return;
          frame.style.setProperty('--glide', RM ? '0s' : '0.6s');
          frame.classList.add('glide');
          place('case');
        },
        RM ? 0 : 560,
      );

      setTimeout(
        () => {
          if (disposed) return;
          frame.classList.remove('bursting');
          laptopEl.classList.remove('landing');
        },
        RM ? 0 : 1780,
      );

      // Action shot, part 4: the closed laptop opens its lid slowly
      setTimeout(
        () => {
          if (disposed) return;
          laptopEl.classList.add('slow');
          void laptopEl.offsetWidth;
          laptopEl.classList.add('open');
          setTimeout(
            () => {
              if (disposed) return;
              laptopEl.classList.add('screen-on');
            },
            RM ? 0 : 620,
          );
        },
        RM ? 0 : 1840,
      );

      // Show the live portfolio when the lid is open
      setTimeout(
        () => {
          if (disposed) return;
          arriveCase();
        },
        RM ? 0 : 3840,
      );
    }

    function swapTo(nextIdx: number) {
      if (busyRef.current || modeRef.current !== 'case') return;
      if (nextIdx < 0) {
        toHero();
        return;
      }
      const n = nextIdx % chapters.length;
      busyRef.current = true;
      caseOut();

      setTimeout(
        () => {
          if (disposed) return;
          chapterRef.current = n;
          setChapterIdx(n);
          playFlash(0.32, 380);
          syncIframeChapter(n);
          caseIn(0);
          setTimeout(() => {
            busyRef.current = false;
          }, RM ? 0 : 520);
        },
        RM ? 0 : 320,
      );
    }

    function toHero() {
      if (busyRef.current || modeRef.current === 'hero') return;
      busyRef.current = true;
      document.body.classList.add('busy');
      caseOut();

      // Close the lid and suck the laptop back into the screen
      laptopEl.classList.remove('open', 'screen-on', 'slow', 'landing', 'emerging');
      void laptopEl.offsetWidth;
      laptopEl.classList.add('leaving');
      frame.classList.remove('throwing', 'bursting');
      throwEl.style.opacity = '0';
      setTimeout(
        () => {
          if (disposed) return;
          laptopEl.classList.remove('show', 'leaving', 'centered');
        },
        RM ? 0 : 500,
      );

      modeRef.current = 'hero';
      setIsCase(false);
      document.body.classList.remove('is-case');

      frame.style.setProperty('--glide', RM ? '0s' : '0.85s');
      frame.classList.add('glide');
      place('hero');

      plate.getAnimations().forEach((a) => a.cancel());
      cut.getAnimations().forEach((a) => a.cancel());
      plate.style.visibility = 'visible';
      cut.style.visibility = 'visible';
      if (!RM) {
        // The avatar appears in the follow-through pose, then catches the laptop back to idle
        setPose('watch');
        cut.style.opacity = '1';
        cut.animate(
          [
            { opacity: 0, transform: 'translateY(-10px) scale(0.97)' },
            { opacity: 1, transform: 'translateY(0) scale(1)' },
          ],
          { duration: 520, delay: 300, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'both' },
        );
        plate.animate(
          [{ transform: 'scale(1.08)' }, { transform: 'scale(1)' }],
          { duration: 800, easing: DEFAULT_EASE, fill: 'forwards' },
        );
        setTimeout(
          () => {
            if (disposed) return;
            setPose('idle');
            cut.animate(
              [
                { transform: 'translateY(6px) scale(0.97)' },
                { transform: 'translateY(0) scale(1)' },
              ],
              { duration: 480, easing: 'cubic-bezier(.16,1,.3,1)' },
            );
          },
          RM ? 0 : 800,
        );
      } else {
        cut.style.opacity = '1';
        setPose('idle');
      }

      setTimeout(
        () => {
          if (disposed) return;
          if (!RM) {
            wm.animate(
              [
                { opacity: 0, transform: 'translateY(40px)', clipPath: 'inset(0 0 0 0)' },
                { opacity: 1, transform: 'translateY(0)', clipPath: 'inset(0 0 0 0)' },
              ],
              { duration: 700, easing: DEFAULT_EASE, fill: 'forwards' },
            );
            script.animate(
              [
                { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
                { opacity: 1, clipPath: 'inset(0 0 0 0)' },
              ],
              { duration: 700, delay: 250, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'forwards' },
            );
            heroCopy?.animate(
              [
                { opacity: 0, transform: 'translateY(24px)' },
                { opacity: 1, transform: 'none' },
              ],
              { duration: 700, delay: 200, easing: DEFAULT_EASE, fill: 'forwards' },
            );
            const drop = badgeEl.animate(
              [
                { opacity: 0, transform: 'translateY(-110%) rotate(6deg)', offset: 0 },
                { opacity: 1, transform: 'translateY(0) rotate(-2deg)', offset: 0.7 },
                { opacity: 1, transform: 'translateY(0) rotate(0deg)', offset: 1 },
              ],
              { duration: 1100, easing: DEFAULT_EASE, fill: 'forwards' },
            );
            drop.onfinish = () => {
              if (modeRef.current === 'hero') startSway();
            };
          } else {
            wm.style.opacity = '1';
            script.style.opacity = '1';
            badgeEl.style.opacity = '1';
            if (heroCopy) heroCopy.style.opacity = '1';
          }
        },
        RM ? 0 : 250,
      );

      setTimeout(
        () => {
          if (disposed) return;
          busyRef.current = false;
          document.body.classList.remove('busy');
          frame.classList.remove('glide');
          topOverscrollRef.current = 0;
        },
        RM ? 0 : 950,
      );
    }

    // Wire up iframe scroll forwarding & automatic ticket chapter sync!
    const iframeEl = iframeRef.current;
    let detachIframe: (() => void) | undefined;
    function attachIframe() {
      detachIframe?.();
      const win = iframeEl?.contentWindow;
      const doc = iframeEl?.contentDocument;
      if (!win || !doc) return;

      let sRaf = 0;
      function onIframeScroll() {
        if (sRaf || modeRef.current !== 'case') return;
        sRaf = requestAnimationFrame(() => {
          sRaf = 0;
          const sections = ['home', 'about', 'skills', 'projects', 'work', 'activities', 'contact'];
          let activeId = 'home';
          for (const id of sections) {
            const el = doc!.getElementById(id);
            if (el && el.getBoundingClientRect().top <= win!.innerHeight * 0.45) {
              activeId = id;
            }
          }
          if (activeId === 'activities') activeId = 'work';
          const mappedIdx =
            activeId === 'projects'
              ? Math.max(3, Math.min(9, chapterRef.current))
              : chapters.findIndex((c) => c.sectionId === activeId);
          if (mappedIdx >= 0 && mappedIdx !== chapterRef.current) {
            chapterRef.current = mappedIdx;
            setChapterIdx(mappedIdx);
          }
        });
      }

      function onIframeWheel(e: WheelEvent) {
        if (modeRef.current !== 'case') return;
        if (win!.scrollY <= 1 && e.deltaY < -18) {
          topOverscrollRef.current += Math.abs(e.deltaY);
          if (topOverscrollRef.current > 180) {
            topOverscrollRef.current = 0;
            toHero();
          }
        } else {
          topOverscrollRef.current = 0;
        }
      }

      win.addEventListener('scroll', onIframeScroll, { passive: true });
      win.addEventListener('wheel', onIframeWheel, { passive: true });
      detachIframe = () => {
        win.removeEventListener('scroll', onIframeScroll);
        win.removeEventListener('wheel', onIframeWheel);
      };
    }
    iframeEl?.addEventListener('load', attachIframe);

    // Expose actions on stage dataset/custom events for React buttons
    (stage as unknown as { __laptopActions?: Record<string, () => void> }).__laptopActions = {
      toCase,
      toHero,
      prev: () => swapTo(chapterRef.current - 1),
      next: () => swapTo(chapterRef.current + 1),
    };

    // Global wheel capture: hero -> dives into laptop; case (outside screen) -> scrolls portfolio iframe!
    function onWheel(e: WheelEvent) {
      if (popoverOpenRef.current) return;
      if (modeRef.current === 'hero') {
        if (Math.abs(e.deltaY) < 18) return;
        e.preventDefault();
        const now = Date.now();
        if (now < wheelLockRef.current) return;
        if (e.deltaY > 0) {
          wheelLockRef.current = now + 900;
          toCase();
        }
      } else {
        // In case mode, allow scrolling the embedded portfolio even if cursor is on the green background!
        const win = iframeRef.current?.contentWindow;
        if (win) {
          e.preventDefault();
          win.scrollBy({ top: e.deltaY, behavior: 'auto' });
          if (win.scrollY <= 1 && e.deltaY < -18) {
            topOverscrollRef.current += Math.abs(e.deltaY);
            if (topOverscrollRef.current > 180) {
              topOverscrollRef.current = 0;
              toHero();
            }
          } else {
            topOverscrollRef.current = 0;
          }
        }
      }
    }

    // Touch swipe support
    let touchY: number | null = null;
    function onTouchStart(e: TouchEvent) {
      if (e.touches.length === 1) touchY = e.touches[0].clientY;
    }
    function onTouchEnd(e: TouchEvent) {
      if (touchY === null || e.changedTouches.length === 0) return;
      const dy = touchY - e.changedTouches[0].clientY;
      touchY = null;
      if (modeRef.current === 'hero' && dy >= 40) toCase();
      else if (modeRef.current === 'case' && dy <= -60) {
        const win = iframeRef.current?.contentWindow;
        if (!win || win.scrollY <= 2) toHero();
      }
    }

    // Keyboard navigation
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setPopover(null);
        return;
      }
      if (popoverOpenRef.current) return;
      if (modeRef.current === 'hero') {
        if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
          e.preventDefault();
          toCase();
        }
      } else {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          swapTo(chapterRef.current + 1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          swapTo(chapterRef.current - 1);
        }
      }
    }

    function onResize() {
      frame.classList.remove('glide');
      place(modeRef.current);
    }

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    return () => {
      disposed = true;
      clearTimeout(failsafe);
      swayAnimRef.current?.cancel();
      detachIframe?.();
      iframeEl?.removeEventListener('load', attachIframe);
      badgeHit?.removeEventListener('pointerenter', handleBadgeHover);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
      document.documentElement.classList.remove('laptop-mode', 'laptop-js');
      document.body.classList.remove('laptop-mode', 'is-case', 'busy');
    };
  }, []);

  function action(name: 'toCase' | 'toHero' | 'prev' | 'next') {
    const acts = (stageRef.current as unknown as { __laptopActions?: Record<string, () => void> })?.__laptopActions;
    acts?.[name]?.();
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus('Email copied.');
    } catch {
      setCopyStatus('Email: ' + email);
    }
  }

  return (
    <div className="laptop-root">
      <div className="stage" ref={stageRef}>
        <div className="frame d-fade" ref={frameRef}>
          {/* Base Hero Photo */}
          <img className="plate" ref={plateRef} src={ASSETS.plate} alt="" decoding="async" />

          {/* Giant Wordmark behind the cutout man */}
          <svg
            className="wm pre"
            ref={wmRef}
            viewBox="0 0 1440 260"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="wm-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ffffff" stopOpacity="1" />
                <stop offset="0.5" stopColor="#f3f2f5" stopOpacity="0.9" />
                <stop offset="1" stopColor="#d9d8dc" stopOpacity="0.28" />
              </linearGradient>
            </defs>
            <text x="14" y="214" textLength="1412" lengthAdjust="spacingAndGlyphs" fill="url(#wm-grad)">
              SHUBHAM
            </text>
          </svg>

          {/* Transparent Cutout of the AI avatar */}
          <img className="cut" ref={cutRef} src={ASSETS.cut} alt="Shubham Sharma AI avatar holding a laptop" decoding="async" />

          {/* Lanyard ID Badge (desktop) */}
          <div ref={badgeWrapRef}>
            <BadgeMarkup />
          </div>

          {/* Handwritten script */}
          <div className="script pre" ref={scriptRef} aria-hidden="true">
            full-stack &amp; AI
          </div>

          {/* Thrown laptop prop + action FX (speed lines and shock ring) */}
          <div className="throw-laptop" ref={throwRef} aria-hidden="true" />
          <div className="fx" aria-hidden="true">
            {SPEED_LINES.map((l) => (
              <span
                key={l.a}
                className="fx-speed"
                style={{ '--a': l.a + 'deg', '--r': l.r + 'px', '--d': l.d + 'ms' } as CSSProperties}
              />
            ))}
            <span className="fx-ring" />
          </div>

          {/* 3D laptop: base and lid. The laptop bursts out of the screen and opens slowly */}
          <div className="laptop3d" aria-hidden={!isCase}>
            <div className="laptop-base" />
            <div className="lid">
              <div className="screen" ref={screenRef} aria-label="Embedded portfolio website">
                <div className="laptop-browser-bar">
                  <div className="laptop-browser-dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </div>
                  <a className="laptop-browser-open" href="/portfolio">
                    open full ↗
                  </a>
                  <span className="laptop-browser-url">portfolio</span>
                </div>
                <div className="screen-viewport">
                  {iframeSrc && (
                    <iframe
                      ref={iframeRef}
                      className="portfolio-iframe"
                      src={iframeSrc}
                      title="Shubham Sharma portfolio website"
                    />
                  )}
                </div>
                <div className="flash" ref={flashRef} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Viewport-pinned UI */}
      <div className={'ui' + (isCase ? ' is-case' : '')}>
        {/* Mobile-only copies */}
        <div className="m-only">
          <svg className="m-wm pre" viewBox="0 0 1440 240" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="m-wm-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ffffff" stopOpacity="1" />
                <stop offset="0.5" stopColor="#f3f2f5" stopOpacity="0.9" />
                <stop offset="1" stopColor="#d9d8dc" stopOpacity="0.3" />
              </linearGradient>
            </defs>
            <text x="10" y="210" textLength="1420" lengthAdjust="spacingAndGlyphs" fill="url(#m-wm-grad)">
              SHUBHAM
            </text>
          </svg>
          <div className="m-script pre" aria-hidden="true">
            full-stack &amp; AI
          </div>
          <div className="m-badge-wrap" ref={mBadgeRef}>
            <BadgeMarkup isMobile />
          </div>
        </div>

        {/* 4 White Hard-Shadow Nav Tags */}
        <button
          type="button"
          className="tag t1 pre"
          onClick={() => (isCase ? action('toHero') : setPopover('about'))}
        >
          {isCase ? 'back to studio' : 'about me'}
        </button>
        <button type="button" className="tag t2 pre" onClick={() => action('toCase')}>
          portfolio
        </button>
        <a
          className="tag t3 pre"
          href="#contacts"
          onClick={(e) => {
            e.preventDefault();
            setCopyStatus('');
            setPopover('contact');
          }}
        >
          contacts
        </a>
        <a className="tag t4 pre" href={'mailto:' + email + '?subject=Project%20Inquiry'}>
          discuss a project
        </a>

        {/* Hero intro: headline + calls to action */}
        <div className="hero-copy pre" ref={heroCopyRef}>
          <h1 className="hc-title">
            Hey, I&rsquo;m Shubham Sharma.
          </h1>
          <p className="hc-sub">Building ideas. Creating experiences. Exploring technology.</p>
          <div className="hc-cta">
            <button type="button" className="hc-btn" onClick={() => action('toCase')}>
              Explore My Work
            </button>
            <button
              type="button"
              className="hc-btn ghost"
              onClick={() => {
                setCopyStatus('');
                setPopover('contact');
              }}
            >
              Let&rsquo;s Connect
            </button>
          </div>
        </div>

        {/* Centre logo (case mode only) */}
        <button type="button" className="centre-logo" onClick={() => action('toHero')}>
          SHUBHAM
        </button>

        {/* Scroll Hint */}
        <button type="button" className="scroll-hint pre" onClick={() => action('toCase')}>
          <span className="hint-line" aria-hidden="true" />
          scroll into the work
        </button>

        {/* Punched Paper Ticket Card (synced with laptop scroll!) */}
        <div className="ticket" ref={ticketRef}>
          <span className="hole h1" />
          <span className="hole h2" />
          <span className="hole h3" />
          <span className="hole h4" />
          <h2>{currentChapter.title}</h2>
          <div className="rows">
            {currentChapter.rows.map((r) => (
              <div key={r}>{r}</div>
            ))}
          </div>
        </div>

        {/* Left Case Description Block */}
        <div className="case-desc" ref={descRef}>
          <div className="k">{currentChapter.key}</div>
          <p>{currentChapter.text}</p>
          <div className="num">
            {String(chapterIdx + 1).padStart(2, '0')} / {String(chapters.length).padStart(2, '0')}
          </div>
          {currentChapter.links && currentChapter.links.length > 0 && (
            <div className="case-links">
              {currentChapter.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                  {l.label} ↗
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Round Prev / Next Buttons */}
        <button
          type="button"
          className={'nav-case prev' + (chapterIdx === 0 ? ' dim' : '')}
          onClick={() => action('prev')}
          aria-label="Previous case"
        >
          <div className="c">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </div>
          <span>
            previous <br />
            case
          </span>
        </button>

        <button
          type="button"
          className="nav-case next"
          onClick={() => action('next')}
          aria-label="Next case"
        >
          <div className="c">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </div>
          <span>
            next <br />
            case
          </span>
        </button>
      </div>

      {/* Punched-Paper Popover for About Me / Contacts */}
      {popover && (
        <div className="popover-backdrop" onClick={() => setPopover(null)}>
          <div className="popover-card" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <span className="hole h1" />
            <span className="hole h2" />
            <span className="hole h3" />
            <span className="hole h4" />
            <button type="button" className="popover-close" onClick={() => setPopover(null)}>
              close ×
            </button>

            {popover === 'about' ? (
              <>
                <h3>Shubham Sharma</h3>
                <p>
                  Full-stack developer &amp; AI builder creating web applications and multi-agent AI systems. Scroll
                  into the laptop to explore the full interactive portfolio.
                </p>
                <div className="popover-rows">
                  <div>
                    <span>EDUCATION</span>
                    <b>Newton School of Tech · Rishihood Univ.</b>
                  </div>
                  <div>
                    <span>ACHIEVEMENT</span>
                    <b>2× Hackathon Winner</b>
                  </div>
                  <div>
                    <span>1ST PLACE</span>
                    <b>Caffeine &amp; Code (Team Prayas)</b>
                  </div>
                  <div>
                    <span>WEB STUDIO</span>
                    <b>Direct Dine (Co-founder &amp; Lead)</b>
                  </div>
                </div>
                <div className="popover-actions">
                  <button
                    type="button"
                    onClick={() => {
                      setPopover(null);
                      action('toCase');
                    }}
                  >
                    Open laptop portfolio →
                  </button>
                  <a className="ghost" href="/experience">
                    Message experience
                  </a>
                  <a className="ghost" href="/plain">
                    Plain version
                  </a>
                </div>
              </>
            ) : (
              <>
                <h3>Let’s Connect</h3>
                <p>Have a project, collaboration, or opportunity in mind? Reach out directly.</p>
                <div className="popover-rows">
                  <div>
                    <span>EMAIL</span>
                    <b>{email}</b>
                  </div>
                  <div>
                    <span>GITHUB</span>
                    <b>github.com/shubhamsharma0707</b>
                  </div>
                  <div>
                    <span>LINKEDIN</span>
                    <b>shubham-sharma-9247393aa</b>
                  </div>
                </div>
                <div className="popover-actions">
                  <a href={'mailto:' + email}>Email Shubham ↗</a>
                  <button type="button" className="ghost" onClick={copyEmail}>
                    Copy email
                  </button>
                  <a className="ghost" href="https://github.com/shubhamsharma0707" target="_blank" rel="noreferrer">
                    GitHub ↗
                  </a>
                  <a
                    className="ghost"
                    href="https://linkedin.com/in/shubham-sharma-9247393aa"
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn ↗
                  </a>
                </div>
                {copyStatus && <p className="popover-status">{copyStatus}</p>}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
