import { useEffect, useRef } from 'react';

type Item = {
  kind: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  rot: number;
  rotSpeed: number;
  alpha: number;
  depth: number;
  text: string;
};

const CODE_LINES = [
  'const dev = () => {',
  '<Tech />',
  'npm run build',
  'function build() {',
  'git commit -m "ship"',
  'async function fetch()',
  'if (code) ship()',
  '{ ...data }',
  '=>',
  '</>',
  'AI + code',
  'GET /api/v1',
  '0101 1100',
  'useEffect(() => {',
  'SELECT * FROM',
  'console.log()',
  'docker compose up',
  'TypeScript',
  'Python',
  'React',
  'Node.js',
  'deploy --prod',
];

function seeded(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawLaptop(ctx: CanvasRenderingContext2D, s: number, alpha: number, stroke: string, fill: string) {
  const w = s;
  const h = s * 0.62;
  ctx.lineWidth = Math.max(1.4, s * 0.028);
  ctx.strokeStyle = stroke;
  ctx.fillStyle = fill;
  roundRect(ctx, -w / 2, -h / 2, w, h, s * 0.07);
  ctx.fill();
  ctx.stroke();
  // keyboard base
  roundRect(ctx, -w * 0.6, h / 2 + s * 0.015, w * 1.2, s * 0.09, s * 0.045);
  ctx.fill();
  ctx.stroke();
  // code lines on screen
  ctx.fillStyle = stroke;
  const lines = [0.42, 0.62, 0.34, 0.52];
  for (let i = 0; i < lines.length; i++) {
    const ly = -h / 2 + h * (0.26 + i * 0.16);
    ctx.globalAlpha = alpha * 0.8;
    roundRect(ctx, -w / 2 + w * 0.14, ly, w * lines[i], h * 0.07, h * 0.035);
    ctx.fill();
  }
}

function drawPhone(ctx: CanvasRenderingContext2D, s: number, alpha: number, stroke: string, fill: string) {
  const w = s * 0.52;
  const h = s;
  ctx.lineWidth = Math.max(1.4, s * 0.035);
  ctx.strokeStyle = stroke;
  ctx.fillStyle = fill;
  roundRect(ctx, -w / 2, -h / 2, w, h, s * 0.12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = stroke;
  ctx.globalAlpha = alpha * 0.8;
  roundRect(ctx, -w * 0.32, -h * 0.34, w * 0.64, h * 0.16, s * 0.03);
  ctx.fill();
  roundRect(ctx, -w * 0.32, -h * 0.1, w * 0.44, h * 0.08, s * 0.03);
  ctx.fill();
  roundRect(ctx, -w * 0.32, h * 0.06, w * 0.56, h * 0.08, s * 0.03);
  ctx.fill();
}

function drawChip(ctx: CanvasRenderingContext2D, s: number, alpha: number, stroke: string, fill: string) {
  const w = s;
  ctx.lineWidth = Math.max(1.4, s * 0.035);
  ctx.strokeStyle = stroke;
  ctx.fillStyle = fill;
  roundRect(ctx, -w / 2, -w / 2, w, w, s * 0.1);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  const pins = 4;
  const step = w / (pins + 1);
  for (let i = 1; i <= pins; i++) {
    const p = -w / 2 + step * i;
    ctx.moveTo(p, -w / 2);
    ctx.lineTo(p, -w / 2 - s * 0.14);
    ctx.moveTo(p, w / 2);
    ctx.lineTo(p, w / 2 + s * 0.14);
    ctx.moveTo(-w / 2, p);
    ctx.lineTo(-w / 2 - s * 0.14, p);
    ctx.moveTo(w / 2, p);
    ctx.lineTo(w / 2 + s * 0.14, p);
  }
  ctx.stroke();
  ctx.fillStyle = stroke;
  ctx.globalAlpha = alpha * 0.75;
  roundRect(ctx, -w * 0.22, -w * 0.22, w * 0.44, w * 0.44, s * 0.05);
  ctx.fill();
}

function drawTerminal(ctx: CanvasRenderingContext2D, s: number, alpha: number, stroke: string, fill: string) {
  const w = s * 1.5;
  const h = s * 0.95;
  ctx.lineWidth = Math.max(1.4, s * 0.03);
  ctx.strokeStyle = stroke;
  ctx.fillStyle = fill;
  roundRect(ctx, -w / 2, -h / 2, w, h, s * 0.08);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = stroke;
  ctx.globalAlpha = alpha * 0.7;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(-w / 2 + s * (0.14 + i * 0.11), -h / 2 + s * 0.14, s * 0.035, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = alpha * 0.8;
  roundRect(ctx, -w * 0.36, -h * 0.12, w * 0.5, h * 0.08, s * 0.03);
  ctx.fill();
  roundRect(ctx, -w * 0.36, h * 0.06, w * 0.34, h * 0.08, s * 0.03);
  ctx.fill();
  roundRect(ctx, -w * 0.36, h * 0.24, w * 0.42, h * 0.08, s * 0.03);
  ctx.fill();
}

function drawNode(ctx: CanvasRenderingContext2D, s: number, alpha: number, stroke: string, fill: string) {
  ctx.lineWidth = Math.max(1.2, s * 0.035);
  ctx.strokeStyle = stroke;
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(0, 0, s * 0.42, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, s * 0.2, 0, Math.PI * 2);
  ctx.fillStyle = stroke;
  ctx.globalAlpha = alpha * 0.8;
  ctx.fill();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * s * 0.55, Math.sin(a) * s * 0.55, s * 0.05, 0, Math.PI * 2);
    ctx.globalAlpha = alpha * 0.55;
    ctx.fill();
  }
}

function drawBrackets(ctx: CanvasRenderingContext2D, s: number, alpha: number, stroke: string) {
  ctx.strokeStyle = stroke;
  ctx.lineWidth = Math.max(2, s * 0.08);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(-s * 0.22, -s * 0.5);
  ctx.lineTo(-s * 0.52, 0);
  ctx.lineTo(-s * 0.22, s * 0.5);
  ctx.moveTo(s * 0.22, -s * 0.5);
  ctx.lineTo(s * 0.52, 0);
  ctx.lineTo(s * 0.22, s * 0.5);
  ctx.moveTo(s * 0.08, -s * 0.42);
  ctx.lineTo(-s * 0.08, s * 0.42);
  ctx.stroke();
}

function drawDb(ctx: CanvasRenderingContext2D, s: number, alpha: number, stroke: string, fill: string) {
  ctx.strokeStyle = stroke;
  ctx.fillStyle = fill;
  ctx.lineWidth = Math.max(1.4, s * 0.035);
  const w = s * 0.9;
  const h = s * 1.05;
  const rx = w / 2;
  const ry = s * 0.16;
  ctx.beginPath();
  ctx.ellipse(0, -h / 2 + ry, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-rx, -h / 2 + ry);
  ctx.lineTo(-rx, h / 2 - ry);
  ctx.ellipse(0, h / 2 - ry, rx, ry, 0, Math.PI, 0, true);
  ctx.lineTo(rx, -h / 2 + ry);
  ctx.stroke();
  for (const f of [0.34, 0.62]) {
    const y = -h / 2 + ry + (h - ry * 2) * f;
    ctx.beginPath();
    ctx.ellipse(0, y, rx, ry, 0, 0.08, Math.PI - 0.08);
    ctx.stroke();
  }
}

export function TechBackdrop() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    const ctx = element.getContext('2d');
    if (!ctx) return;
    const el = element;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 1;
    let height = 1;
    let dpr = 1;
    let raf = 0;
    let last = performance.now();
    let elapsed = 0;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let scrollY = 0;
    const rand = seeded(2026);

    const items: Item[] = [];
    const kinds = 7;
    for (let i = 0; i < 38; i++) {
      const kind = Math.floor(rand() * kinds);
      const large = kind === 0 || kind === 3;
      const size = large ? 78 + rand() * 60 : kind === 2 ? 26 + rand() * 18 : 38 + rand() * 46;
      items.push({
        kind,
        x: rand(),
        y: rand(),
        size,
        speed: 5 + rand() * 9,
        rot: (rand() - 0.5) * (kind === 1 ? 0.4 : 0.22),
        rotSpeed: (rand() - 0.5) * 0.025,
        alpha: large ? 0.1 + rand() * 0.08 : 0.16 + rand() * 0.16,
        depth: 0.4 + rand() * 0.9,
        text: CODE_LINES[Math.floor(rand() * CODE_LINES.length)],
      });
    }

    // Circuit traces: horizontal lines with right-angle bends and moving pulses
    const traces = Array.from({ length: 9 }, () => ({
      y: 0.08 + rand() * 0.84,
      start: rand() * 0.5,
      span: 0.25 + rand() * 0.5,
      drop: (rand() > 0.5 ? 1 : -1) * (20 + rand() * 70),
      alpha: 0.06 + rand() * 0.07,
      speed: 0.05 + rand() * 0.09,
      offset: rand(),
    }));

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      el.width = Math.round(width * dpr);
      el.height = Math.round(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }

    function draw() {
      const c = ctx!;
      c.clearRect(0, 0, width, height);
      const reduced = motion.matches;
      const t = reduced ? 0 : elapsed;

      // Circuit traces
      traces.forEach((tr) => {
        const x0 = tr.start * width - pointerX * 10;
        const x1 = x0 + tr.span * width;
        const y0 = tr.y * height - scrollY * 0.06;
        const bendX = x0 + (x1 - x0) * 0.55;
        c.save();
        c.strokeStyle = `rgba(207, 238, 224, ${tr.alpha})`;
        c.lineWidth = 1;
        c.beginPath();
        c.moveTo(x0, y0);
        c.lineTo(bendX, y0);
        c.lineTo(bendX + Math.abs(tr.drop) * 0.4, y0 + tr.drop);
        c.lineTo(x1, y0 + tr.drop);
        c.stroke();
        // pad dots
        c.fillStyle = `rgba(207, 238, 224, ${tr.alpha * 3.2})`;
        for (const [px, py] of [[x0, y0], [x1, y0 + tr.drop]] as const) {
          c.beginPath();
          c.arc(px, py, 2, 0, Math.PI * 2);
          c.fill();
        }
        // moving pulse
        if (!reduced) {
          const p = (tr.offset + t * tr.speed) % 1;
          const px = x0 + (x1 - x0) * p;
          const py = p < 0.55 ? y0 : y0 + tr.drop;
          c.fillStyle = 'rgba(255, 255, 255, 0.5)';
          c.beginPath();
          c.arc(px, py, 2.2, 0, Math.PI * 2);
          c.fill();
        }
        c.restore();
      });

      // Floating tech objects and code snippets
      items.forEach((it) => {
        const baseX = it.x * width;
        const baseY = ((it.y * height - t * it.speed - scrollY * 0.08 * it.depth) % (height + 240) + (height + 240)) % (height + 240) - 120;
        const x = baseX - pointerX * 26 * it.depth;
        const y = baseY - pointerY * 16 * it.depth;
        c.save();
        c.translate(x, y);
        c.rotate(it.rot + (motion.matches ? 0 : Math.sin(t * 0.3 + it.x * 9) * 0.03 + it.rotSpeed * t));
        c.globalAlpha = it.alpha;
        const stroke = 'rgba(214, 245, 232, 0.92)';
        const fill = 'rgba(16, 72, 52, 0.55)';
        switch (it.kind) {
          case 0:
            drawLaptop(c, it.size, it.alpha, stroke, fill);
            break;
          case 1:
            drawPhone(c, it.size, it.alpha, stroke, fill);
            break;
          case 2:
            drawChip(c, it.size * 0.8, it.alpha, stroke, fill);
            break;
          case 3:
            drawTerminal(c, it.size, it.alpha, stroke, fill);
            break;
          case 4:
            drawNode(c, it.size * 0.8, it.alpha, stroke, fill);
            break;
          case 5:
            drawBrackets(c, it.size * 0.9, it.alpha, stroke);
            break;
          default:
            drawDb(c, it.size * 0.8, it.alpha, stroke, fill);
        }
        c.restore();
      });

      // Floating code snippets
      c.save();
      c.font = '600 14px "Inter Tight", ui-monospace, monospace';
      c.textBaseline = 'middle';
      const snippets = items.slice(0, 14);
      snippets.forEach((it, i) => {
        const baseX = ((it.x + 0.37) % 1) * width;
        const baseY = (((it.y + 0.21) % 1) * height - t * it.speed * 0.7 - scrollY * 0.05) % (height + 60);
        const y = (baseY + height + 60) % (height + 60) - 30;
        c.globalAlpha = 0.16 + (i % 4) * 0.045;
        c.fillStyle = '#dedde3';
        c.fillText(CODE_LINES[i % CODE_LINES.length], baseX - pointerX * 14 * it.depth, y);
      });
      c.restore();
    }

    function tick(ts: number) {
      if (document.hidden || motion.matches) {
        raf = 0;
        return;
      }
      const dt = Math.min(0.05, (ts - last) / 1000);
      last = ts;
      elapsed += dt;
      pointerX += (targetX - pointerX) * 0.045;
      pointerY += (targetY - pointerY) * 0.045;
      draw();
      raf = requestAnimationFrame(tick);
    }

    function wake() {
      if (raf || document.hidden) return;
      if (motion.matches) {
        draw();
        return;
      }
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }

    function onPointer(e: PointerEvent) {
      targetX = (e.clientX / Math.max(1, width) - 0.5) * 2;
      targetY = (e.clientY / Math.max(1, height) - 0.5) * 2;
      wake();
    }
    function onScroll() {
      scrollY = window.scrollY;
      wake();
    }

    resize();
    onScroll();
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointer, { passive: true });
    motion.addEventListener('change', wake);
    document.addEventListener('visibilitychange', wake);
    wake();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointer);
      motion.removeEventListener('change', wake);
      document.removeEventListener('visibilitychange', wake);
    };
  }, []);

  return (
    <div className="tech-backdrop" aria-hidden="true">
      <div className="tech-fallback" />
      <canvas ref={canvas} />
      <div className="tech-vignette" />
    </div>
  );
}
