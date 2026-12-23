import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { projects, type Project } from '../content/projects';

/*
 * Project ribbon, after motion.md ("Craft in Motion").
 * One scroll number drives a 3D strip of project cards. The strip slides along
 * a fixed rail, then each card flies into a calm grid. Colours come from the
 * grey theme. The card art is drawn on a canvas, one per project.
 */

const CARD_W = 2.1;
const CARD_H = 1.32;
const STEP = CARD_W + 0.03;
const NX = 28;
const NY = 3;
const FOV = 35;
const GZ = 8;

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);
const out = (t: number) => 1 - (1 - t) ** 3;
const span = (p: number, a: number, b: number) => clamp((p - a) / (b - a));

const VS = `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const FS = `uniform sampler2D map;uniform float ready,radius;varying vec2 vUv;
void main(){
  vec2 q=(abs(vUv-.5)-.5)*vec2(1.59,1.)+radius;
  float d=length(max(q,0.))+min(max(q.x,q.y),0.)-radius;
  float px=fwidth(d),a=1.-smoothstep(-px,px,d);
  if(a<.01)discard;
  vec2 uv=vUv;if(!gl_FrontFacing)uv.x=1.-uv.x;
  vec3 c=mix(vec3(.05),texture2D(map,uv).rgb,ready);
  float edge=smoothstep(-.010-px,-.010,d);
  gl_FragColor=vec4(mix(c,vec3(1.),edge*.09),a);
}`;

const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';
const SANS = '"Inter Tight", Inter, system-ui, sans-serif';
const INK = '#f4f4f5';
const MID = '#b6b5bb';
const DIM = '#8a8990';
const ACCENT = '#d9d8dc';

function wrapText(g: CanvasRenderingContext2D, text: string, maxWidth: number, maxLines: number): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (g.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
      if (lines.length === maxLines) break;
    } else {
      line = test;
    }
  }
  if (lines.length < maxLines && line) lines.push(line);
  return lines;
}

function truncate(g: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  if (g.measureText(text).width <= maxWidth) return text;
  let cut = text;
  while (cut.length > 4 && g.measureText(cut + '…').width > maxWidth) cut = cut.slice(0, -1);
  return cut + '…';
}

/* Card art: number, project name, one line about it, the stack, and a motif. */
function drawCard(index: number, project: Project): HTMLCanvasElement {
  const W = 1024;
  const H = 640;
  const cv = document.createElement('canvas');
  cv.width = W;
  cv.height = H;
  const g = cv.getContext('2d');
  if (!g) return cv;

  const bg = g.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#19191d');
  bg.addColorStop(0.55, '#101013');
  bg.addColorStop(1, '#0b0b0d');
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);

  g.strokeStyle = 'rgba(255,255,255,0.05)';
  g.lineWidth = 1;
  for (let x = 64; x < W; x += 64) {
    g.beginPath();
    g.moveTo(x + 0.5, 0);
    g.lineTo(x + 0.5, H);
    g.stroke();
  }
  for (let y = 64; y < H; y += 64) {
    g.beginPath();
    g.moveTo(0, y + 0.5);
    g.lineTo(W, y + 0.5);
    g.stroke();
  }

  // Motif on the right, one shape family per project.
  g.save();
  g.translate(W * 0.79, H * 0.47);
  g.lineWidth = 2;
  g.strokeStyle = 'rgba(217,216,220,0.5)';
  g.fillStyle = 'rgba(217,216,220,0.85)';
  const kind = index % 4;
  if (kind === 0) {
    for (let r = 42; r <= 210; r += 42) {
      g.beginPath();
      g.arc(0, 0, r, 0, Math.PI * 2);
      g.stroke();
    }
    g.beginPath();
    g.arc(0, 0, 12, 0, Math.PI * 2);
    g.fill();
  } else if (kind === 1) {
    const nodes: [number, number][] = [
      [0, -96],
      [-104, 34],
      [96, 30],
      [0, 118],
    ];
    g.strokeStyle = 'rgba(217,216,220,0.32)';
    nodes.forEach(([x, y], i) => {
      nodes.forEach(([x2, y2], j) => {
        if (j <= i) return;
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x2, y2);
        g.stroke();
      });
    });
    nodes.forEach(([x, y]) => {
      g.beginPath();
      g.arc(x, y, 15, 0, Math.PI * 2);
      g.fill();
    });
  } else if (kind === 2) {
    const rows = [168, 96, 212];
    g.strokeStyle = 'rgba(217,216,220,0.14)';
    rows.forEach((w, r) => {
      const y = -110 + r * 110;
      g.beginPath();
      g.roundRect(-w / 2, y, w, 58, 12);
      g.stroke();
    });
    g.fillStyle = 'rgba(217,216,220,0.28)';
    rows.forEach((w, r) => {
      const y = -110 + r * 110;
      g.beginPath();
      g.roundRect(-w / 2, y, w * (r === 1 ? 0.42 : 0.72), 58, 12);
      g.fill();
    });
  } else {
    g.beginPath();
    for (let x = -200; x <= 200; x += 8) {
      const y = Math.sin(x / 42) * 78;
      if (x === -200) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    g.stroke();
    g.fillStyle = 'rgba(217,216,220,0.14)';
    g.beginPath();
    g.arc(120, -34, 9, 0, Math.PI * 2);
    g.arc(-70, 62, 6, 0, Math.PI * 2);
    g.fill();
  }
  g.restore();

  const pad = 56;
  g.textBaseline = 'top';
  g.fillStyle = DIM;
  g.font = '500 22px ' + MONO;
  g.fillText(`PROJECT ${String(index + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}`, pad, pad);

  g.fillStyle = INK;
  g.font = '800 88px ' + SANS;
  const nameLines = wrapText(g, project.name.toUpperCase(), W - pad * 2 - 180, 2);
  nameLines.forEach((line, i) => g.fillText(line, pad, 132 + i * 86));

  g.fillStyle = MID;
  g.font = '400 26px ' + SANS;
  const leadLines = wrapText(g, project.lead, W * 0.56, 3);
  leadLines.forEach((line, i) => g.fillText(line, pad, 132 + nameLines.length * 86 + 26 + i * 36));

  g.fillStyle = ACCENT;
  g.font = '500 21px ' + MONO;
  const stack = project.stack ?? (project.detail ?? 'Full-stack build');
  g.fillText(truncate(g, stack.toUpperCase(), W - pad * 2 - 80), pad, H - pad - 26);
  g.fillStyle = INK;
  g.font = '500 26px ' + SANS;
  g.fillText('↗', W - pad - 22, H - pad - 30);

  return cv;
}

export function ProjectRibbon({ onSelect }: { onSelect?: (index: number) => void }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const l1Ref = useRef<HTMLDivElement>(null);
  const l2Ref = useRef<HTMLDivElement>(null);
  const capRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const selectRef = useRef(onSelect);
  selectRef.current = onSelect;
  const [noWebGL, setNoWebGL] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const track = trackRef.current!;
    const stage = stageRef.current!;
    const l1 = l1Ref.current!;
    const l2 = l2Ref.current!;
    const cap = capRef.current!;
    const rule = ruleRef.current!;
    const nameEl = nameRef.current!;
    if (!canvas) return;

    const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // With reduced motion the grid is static, so the long scroll track is not needed.
    if (RM) track.style.height = '100svh';

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      // No WebGL: show a plain grid of the projects instead of an empty stage.
      setNoWebGL(true);
      return;
    }
    renderer.setClearColor(0, 0);
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);

    /* rail */
    const SAMPLES = 1200;
    const PH0 = -1.5;
    const PH1 = Math.PI * 2 + 1.35;
    const pathP: THREE.Vector3[] = [];
    const pathT: THREE.Vector3[] = [];
    let pathLength = 1;

    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 160; i++) {
      const t = i / 160;
      const ph = mix(PH0, PH1, t);
      const cs = Math.cos(ph);
      const u = 2 * t - 1;
      const depth = cs > 0 ? 7.6 + 16.4 * cs ** 0.9 : 7.6 + 2.2 * cs;
      const edge = 0.84 + 0.5 * span(0.14 - t, 0, 0.14) + 0.8 * span(t, 0.84, 1);
      pts.push(
        new THREE.Vector3(
          edge * Math.sin(ph) * depth * 0.561,
          0.5 * Math.sign(u) * Math.abs(u) ** 1.4 * depth * 0.63,
          -depth,
        ),
      );
    }
    const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
    curve.arcLengthDivisions = 1500;
    pathLength = curve.getLength();
    for (let i = 0; i <= SAMPLES; i++) {
      const u = i / SAMPLES;
      pathP.push(curve.getPointAt(u));
      pathT.push(curve.getTangentAt(u));
    }

    const op = new THREE.Vector3();
    const ot = new THREE.Vector3();
    const up = new THREE.Vector3();
    const Y = new THREE.Vector3(0, 1, 0);
    const vp = new THREE.Vector3();
    function at(s: number, pointOut: THREE.Vector3, tangentOut: THREE.Vector3) {
      const f = clamp(s / pathLength) * SAMPLES;
      const i = Math.min(SAMPLES - 1, Math.floor(f));
      const k = f - i;
      pointOut.lerpVectors(pathP[i], pathP[i + 1], k);
      tangentOut.lerpVectors(pathT[i], pathT[i + 1], k).normalize();
    }

    /* cards */
    type Rect = { x: number; y: number; w: number; h: number; vw: number; vh: number; c: number; r: number };
    type Card = {
      i: number;
      name: string;
      geo: THREE.PlaneGeometry;
      mat: THREE.ShaderMaterial;
      tex: THREE.CanvasTexture;
      mesh: THREE.Mesh;
      rect: Rect | null;
    };

    const cards: Card[] = projects.map((project, i) => {
      const tex = new THREE.CanvasTexture(drawCard(i, project));
      tex.colorSpace = THREE.NoColorSpace;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = false;
      tex.needsUpdate = true;
      const geo = new THREE.PlaneGeometry(1, 1, NX, NY);
      const mat = new THREE.ShaderMaterial({
        vertexShader: VS,
        fragmentShader: FS,
        transparent: true,
        side: THREE.DoubleSide,
        uniforms: { map: { value: tex }, ready: { value: 1 }, radius: { value: 0.018 } },
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.frustumCulled = false;
      scene.add(mesh);
      return { i, name: project.name, geo, mat, tex, mesh, rect: null };
    });

    /* layout */
    const count = cards.length;
    let W = 1;
    let H = 1;
    let asp = 1;
    let cols = 3;
    let rows = 3;
    let tanH = 0.3153;

    function resize() {
      W = stage.clientWidth || 1;
      H = stage.clientHeight || 1;
      asp = W / H;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(W, H, false);
      camera.aspect = asp;
      camera.fov = asp < 16 / 9 ? (Math.atan(0.561 / asp) * 360) / Math.PI : FOV;
      camera.updateProjectionMatrix();
      tanH = Math.tan((camera.fov * Math.PI) / 360);
      cols = asp < 1.05 ? 2 : 3;
      rows = Math.ceil(count / cols);
    }
    resize();

    function grid(i: number): Rect {
      const vh = 2 * GZ * tanH;
      const vw = vh * asp;
      let gw = vw * (cols === 3 ? 0.72 : 0.86);
      let gap = gw * 0.02;
      let cw = (gw - gap * (cols - 1)) / cols;
      let ch = cw / (CARD_W / CARD_H);
      let gh = ch * rows + gap * 1.4 * (rows - 1);
      const maxH = vh * 0.64;
      if (gh > maxH) {
        const s = maxH / gh;
        cw *= s;
        ch *= s;
        gap *= s;
        gh = maxH;
        gw = cw * cols + gap * (cols - 1);
      }
      const c = i % cols;
      const r = Math.floor(i / cols);
      return {
        x: -gw / 2 + cw / 2 + c * (cw + gap),
        y: gh / 2 - ch / 2 - r * (ch + gap * 1.4),
        w: cw,
        h: ch,
        vw,
        vh,
        c,
        r,
      };
    }

    /* scroll */
    let target = 0;
    let p = RM ? 1 : 0;

    function readScroll() {
      // How far the track has passed the top of the screen, over the part it can travel.
      const passed = -track.getBoundingClientRect().top;
      const usable = track.offsetHeight - window.innerHeight;
      target = usable > 0 ? clamp(passed / usable) : 0;
    }
    readScroll();
    window.addEventListener('scroll', readScroll, { passive: true });

    /* poses */
    function poseRibbon(c: Card, head: number) {
      const pos = c.geo.attributes.position;
      const centre = head - c.i * STEP;
      for (let iy = 0; iy <= NY; iy++) {
        for (let ix = 0; ix <= NX; ix++) {
          const k = iy * (NX + 1) + ix;
          const lu = ix / NX - 0.5;
          const lv = 0.5 - iy / NY;
          at(centre + lu * CARD_W, op, ot);
          up.copy(Y).addScaledVector(ot, -Y.dot(ot)).normalize();
          vp.copy(op).addScaledVector(up, lv * CARD_H);
          pos.setXYZ(k, vp.x, vp.y, vp.z);
        }
      }
      pos.needsUpdate = true;
    }

    function poseGrid(c: Card, q: number, g: Rect) {
      const pos = c.geo.attributes.position;
      const dx = (g.c - (cols - 1) / 2) * 1.2;
      const dy = g.r < rows / 2 ? 1 : -1;
      const ox = dx * g.vw * 0.62 * (1 - q);
      const oy = dy * g.vh * (g.c === Math.floor(cols / 2) ? 0.95 : 0.34) * (1 - q);
      const tilt = (1 - q) * 0.22 * (g.c - 1 || 0.5) * dy;
      const cs = Math.cos(tilt);
      const sn = Math.sin(tilt);
      for (let iy = 0; iy <= NY; iy++) {
        for (let ix = 0; ix <= NX; ix++) {
          const k = iy * (NX + 1) + ix;
          const x = (ix / NX - 0.5) * g.w;
          const y = (0.5 - iy / NY) * g.h;
          pos.setXYZ(
            k,
            g.x + ox + x * cs - y * sn,
            g.y + oy + x * sn + y * cs,
            -GZ - (1 - q) * 0.6 * Math.sin((ix / NX) * Math.PI),
          );
        }
      }
      pos.needsUpdate = true;
      c.rect = g;
    }

    const RIB_A = 0.12;
    const RIB_B = 0.62;

    function render() {
      const rise = 1 - out(span(p, 0, 0.12));
      const run = mix(-50, 76, span(p, 0, 0.58));
      l1.style.transform = `translate3d(${run}vw,${rise * 30}vh,0)`;
      l2.style.transform = `translate3d(${-run}vw,${rise * 30}vh,0)`;
      cap.style.opacity = String(1 - span(p, 0.1, 0.18));
      cap.style.transform = `translate(-50%,calc(-50% + ${rise * 30}vh))`;
      rule.style.transform = `scaleX(${ease(span(p, 0.66, 0.82))})`;

      const pr = span(p, RIB_A, RIB_B);
      const head = mix(0, pathLength + count * STEP, pr);
      for (const c of cards) {
        const s = head - c.i * STEP;
        const end = pathLength - CARD_W;
        if (s < end) {
          c.mesh.visible = s > CARD_W;
          c.rect = null;
          if (c.mesh.visible) poseRibbon(c, head);
        } else {
          const st = mix(RIB_A, RIB_B, (end + c.i * STEP) / (pathLength + count * STEP));
          const q = out(span(p, st, st + 0.13));
          c.mesh.visible = q > 0.001;
          if (c.mesh.visible) poseGrid(c, q, grid(c.i));
        }
      }
      renderer.render(scene, camera);
    }

    /* hover + click on the landed grid */
    let hovered: Card | null = null;

    function hitTest(event: PointerEvent): Card | null {
      if (p < 0.84) return null;
      const r = stage.getBoundingClientRect();
      const nx = (event.clientX - r.left) / r.width - 0.5;
      const ny = 0.5 - (event.clientY - r.top) / r.height;
      for (const c of cards) {
        const g = c.rect;
        if (!g) continue;
        const x = nx * g.vw;
        const y = ny * g.vh;
        if (Math.abs(x - g.x) < g.w / 2 && Math.abs(y - g.y) < g.h / 2) return c;
      }
      return null;
    }

    function onPointerMove(event: PointerEvent) {
      hovered = hitTest(event);
      nameEl.style.opacity = hovered ? '1' : '0';
      stage.style.cursor = hovered ? 'pointer' : '';
      if (hovered) {
        const r = stage.getBoundingClientRect();
        nameEl.textContent = hovered.name;
        nameEl.style.transform = `translate(${event.clientX - r.left + 14}px,${event.clientY - r.top + 16}px)`;
      }
    }

    function onPointerLeave() {
      hovered = null;
      nameEl.style.opacity = '0';
      stage.style.cursor = '';
    }

    function onClick() {
      if (hovered) selectRef.current?.(hovered.i);
    }

    stage.addEventListener('pointermove', onPointerMove);
    stage.addEventListener('pointerleave', onPointerLeave);
    stage.addEventListener('click', onClick);

    /* loop, paused when the stage is off screen */
    let frame = 0;
    let running = true;
    function loop() {
      frame = requestAnimationFrame(loop);
      if (!running) return;
      if (!RM) {
        p += (target - p) * 0.09;
        if (Math.abs(target - p) < 0.00005) p = target;
      }
      render();
    }
    loop();

    const io = new IntersectionObserver(
      (entries) => {
        running = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0 },
    );
    io.observe(stage);

    let resizeFrame = 0;
    const ro = new ResizeObserver(() => {
      if (resizeFrame) return;
      resizeFrame = requestAnimationFrame(() => {
        resizeFrame = 0;
        resize();
        render();
      });
    });
    ro.observe(stage);

    return () => {
      cancelAnimationFrame(frame);
      if (resizeFrame) cancelAnimationFrame(resizeFrame);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('scroll', readScroll);
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerleave', onPointerLeave);
      stage.removeEventListener('click', onClick);
      cards.forEach((c) => {
        scene.remove(c.mesh);
        c.geo.dispose();
        c.mat.dispose();
        c.tex.dispose();
      });
      renderer.dispose();
    };
  }, []);

  if (noWebGL) {
    return (
      <ul className="pm-fallback">
        {projects.map((project, index) => (
          <li key={project.id}>
            <button type="button" onClick={() => selectRef.current?.(index)}>
              <span className="pm-fallback-num">{String(index + 1).padStart(2, '0')}</span>
              <strong>{project.name}</strong>
              <span>{project.lead}</span>
            </button>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="ribbon-wrap">
      <div className="pm-track" ref={trackRef}>
        <div className="pm-stage" ref={stageRef}>
          <h2 className="pm-sr">Code in motion</h2>
          <div className="pm-line pm-l1" aria-hidden="true">
            <span ref={l1Ref}>CODE IN</span>
          </div>
          <div className="pm-line pm-l2" aria-hidden="true">
            <span ref={l2Ref}>MOTION</span>
          </div>
          <div className="pm-cap" ref={capRef}>
            Seven builds: products, agents and team projects.
          </div>
          <div className="pm-rule" ref={ruleRef} />
          <canvas className="pm-canvas" ref={canvasRef} aria-hidden="true" />
          <div className="pm-name" ref={nameRef} />
          <ul className="pm-sr">
            {projects.map((project, index) => (
              <li key={project.id}>
                <button type="button" onClick={() => selectRef.current?.(index)}>
                  {project.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
