import * as THREE from 'three';

type Palette = {
  deep: THREE.Color;
  mid: THREE.Color;
  light: THREE.Color;
  high: THREE.Color;
  rim: THREE.Color;
  ring: THREE.Color;
  moon: THREE.Color;
  rings: number; // 0..1 visibility
  photoType: 0 | 1 | 2;
  photoMix: number;
  tilt: number;
  lightAngle: number;
};

const rawPalettes: Array<{
  colors: [string, string, string, string, string, string, string];
  rings: number;
  photoType: 0 | 1 | 2;
  photoMix: number;
  tilt: number;
  lightAngle: number;
}> = [
  // Home — Solaris: dark obsidian/graphite gas giant with quiet yellow bands & crisp rings
  {
    colors: ['#0c0c0a', '#26241d', '#7c6b3b', '#e7cf82', '#efd06b', '#cbb982', '#a8a293'],
    rings: 1,
    photoType: 0,
    photoMix: 0.45,
    tilt: 0.28,
    lightAngle: -0.68,
  },
  // About — Meridian: cratered graphite-stone planet with orbiting moons
  {
    colors: ['#0a0a09', '#21201d', '#5c584e', '#cbc3ae', '#e5c667', '#a69c7e', '#b5ae9c'],
    rings: 0.12,
    photoType: 2,
    photoMix: 0.65,
    tilt: -0.22,
    lightAngle: -0.95,
  },
  // Projects — Aurelia: bronze-graphite ringed planet with subtle golden lit limb
  {
    colors: ['#0e0c08', '#2d2617', '#8b7232', '#ebd48a', '#f2d36b', '#d4be82', '#b3a584'],
    rings: 0.95,
    photoType: 0,
    photoMix: 0.42,
    tilt: 0.36,
    lightAngle: -0.45,
  },
  // Work — Obsidian: minimal dark charcoal iron planet, crisp crescent rim
  {
    colors: ['#090909', '#1f1e1b', '#4e4c44', '#bfb79f', '#dfbe59', '#9c9274', '#9e9a8f'],
    rings: 0.55,
    photoType: 1,
    photoMix: 0.55,
    tilt: 0.16,
    lightAngle: -1.15,
  },
  // Activities — Ecliptic: textured lunar-ochre world with wide moon orbits
  {
    colors: ['#0c0b09', '#29261f', '#72623a', '#dfd0a4', '#eac962', '#bfb084', '#b8b09a'],
    rings: 0.2,
    photoType: 2,
    photoMix: 0.62,
    tilt: -0.18,
    lightAngle: -0.78,
  },
  // Contact — Aphelion: quiet black-and-brass ringed planet at dusk angle
  {
    colors: ['#080807', '#23211b', '#6d5e34', '#e8d493', '#efd16c', '#c7b580', '#aba492'],
    rings: 1,
    photoType: 0,
    photoMix: 0.4,
    tilt: 0.24,
    lightAngle: -0.58,
  },
];

const palettes: Palette[] = rawPalettes.map((p) => ({
  deep: new THREE.Color(p.colors[0]),
  mid: new THREE.Color(p.colors[1]),
  light: new THREE.Color(p.colors[2]),
  high: new THREE.Color(p.colors[3]),
  rim: new THREE.Color(p.colors[4]),
  ring: new THREE.Color(p.colors[5]),
  moon: new THREE.Color(p.colors[6]),
  rings: p.rings,
  photoType: p.photoType,
  photoMix: p.photoMix,
  tilt: p.tilt,
  lightAngle: p.lightAngle,
}));

function seededRandom(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function ringTexture() {
  const size = 1024;
  const data = new Uint8Array(size * 4);
  for (let i = 0; i < size; i++) {
    const r = i / (size - 1);
    const fine =
      0.55 +
      0.16 * Math.sin(r * 72) +
      0.11 * Math.sin(r * 195 + 1.1) +
      0.07 * Math.sin(r * 410 + 0.4) +
      0.04 * Math.sin(r * 860);
    // Crisp Cassini-style divisions
    let gap = 1;
    if (r > 0.54 && r < 0.585) gap = 0.08;
    else if (r > 0.77 && r < 0.795) gap = 0.14;
    else if (r > 0.24 && r < 0.255) gap = 0.28;
    const innerFade = Math.min(1, r * 14);
    const outerFade = Math.min(1, (1 - r) * 18);
    const density = Math.max(0, Math.min(1, fine * gap * innerFade * outerFade));
    const tone = 165 + Math.round(75 * Math.sin(r * 46) * 0.5 + 35);
    data[i * 4] = Math.min(255, tone);
    data[i * 4 + 1] = Math.min(255, tone - 6);
    data[i * 4 + 2] = Math.min(255, tone - 28);
    data[i * 4 + 3] = Math.round(density * 255);
  }
  const tex = new THREE.DataTexture(data, size, 1, THREE.RGBAFormat);
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipMapLinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}

const planetVertex = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewWorld;
  varying vec3 vLocalDir;

  void main() {
    vUv = uv;
    vLocalDir = normalize(position);
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewWorld = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const planetFragment = /* glsl */ `
  uniform sampler2D uPhotoA;
  uniform sampler2D uPhotoB;
  uniform float uPhotoBlend;
  uniform float uPhotoMix;
  uniform float uTime;
  uniform vec3 uDeep;
  uniform vec3 uMid;
  uniform vec3 uLight;
  uniform vec3 uHigh;
  uniform vec3 uRim;
  uniform vec3 uSunDir;

  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewWorld;
  varying vec3 vLocalDir;

  // Seamless 3D value noise so there is zero UV seam anywhere on the sphere
  float hash3(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise3(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(
        mix(hash3(i + vec3(0, 0, 0)), hash3(i + vec3(1, 0, 0)), f.x),
        mix(hash3(i + vec3(0, 1, 0)), hash3(i + vec3(1, 1, 0)), f.x),
        f.y
      ),
      mix(
        mix(hash3(i + vec3(0, 0, 1)), hash3(i + vec3(1, 0, 1)), f.x),
        mix(hash3(i + vec3(0, 1, 1)), hash3(i + vec3(1, 1, 1)), f.x),
        f.y
      ),
      f.z
    );
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise3(p);
      p = p * 2.03 + vec3(1.7, -2.3, 0.9);
      a *= 0.5;
    }
    return v;
  }

  // Softly blend equirectangular seam by mixing shifted UV across u=0/1
  float sampleSeamlessLuma(sampler2D tex, vec2 uv) {
    vec3 c1 = texture2D(tex, uv).rgb;
    vec3 c2 = texture2D(tex, vec2(uv.x + 0.5, uv.y)).rgb;
    float seam = abs(fract(uv.x) - 0.5) * 2.0; // 0 at center, 1 at seam
    float w = smoothstep(0.72, 1.0, seam);
    vec3 c = mix(c1, c2, w * 0.85);
    return dot(c, vec3(0.299, 0.587, 0.114));
  }

  void main() {
    vec3 p = vLocalDir;
    float lat = p.y;
    // Gentle atmospheric band turbulence (completely seamless in 3D!)
    vec3 flow = p * 3.1 + vec3(uTime * 0.012, 0.0, uTime * 0.008);
    float warp = fbm(flow) - 0.5;
    float detail = fbm(p * 6.5 + vec3(warp * 1.4, -warp * 0.6, uTime * 0.006));
    float bands = 0.5
      + 0.24 * sin(lat * 20.0 + warp * 4.8)
      + 0.13 * sin(lat * 39.0 - warp * 3.1)
      + 0.08 * sin(lat * 7.5 + detail * 2.2)
      + (detail - 0.5) * 0.28;
    float procLevel = clamp(bands, 0.0, 1.0);

    float lumA = sampleSeamlessLuma(uPhotoA, vUv);
    float lumB = sampleSeamlessLuma(uPhotoB, vUv);
    float photoLum = clamp((mix(lumA, lumB, uPhotoBlend) - 0.14) * 1.35, 0.0, 1.0);

    float level = mix(procLevel, photoLum, uPhotoMix);

    vec3 albedo = mix(uDeep, uMid, smoothstep(0.05, 0.42, level));
    albedo = mix(albedo, uLight, smoothstep(0.38, 0.68, level));
    albedo = mix(albedo, uHigh, smoothstep(0.66, 0.94, level) * 0.82);

    vec3 n = normalize(vNormalWorld);
    vec3 v = normalize(vViewWorld);
    vec3 l = normalize(uSunDir);

    float ndl = dot(n, l);
    float diffuse = smoothstep(-0.14, 0.95, ndl);
    float day = smoothstep(-0.22, 0.25, ndl);
    float rim = pow(1.0 - max(dot(n, v), 0.0), 3.4);
    float sunRim = pow(1.0 - max(dot(n, v), 0.0), 2.3) * smoothstep(-0.25, 0.75, ndl);

    // Subtle dark-side ambient keeps the silhouette architectural against pure black
    vec3 color = albedo * (0.045 + 0.98 * diffuse);
    color += uRim * sunRim * 0.48;
    color += uMid * rim * 0.25 * (1.0 - day);

    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const glowVertex = /* glsl */ `
  varying vec3 vNormalWorld;
  varying vec3 vViewWorld;
  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewWorld = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const glowFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uSunDir;
  uniform float uOpacity;
  varying vec3 vNormalWorld;
  varying vec3 vViewWorld;
  void main() {
    vec3 n = normalize(vNormalWorld);
    vec3 v = normalize(vViewWorld);
    // For a BackSide sphere, dot(-n, v) is 0 at the outer boundary and 1 at the center,
    // so this fades smoothly to 0 with no hard cutoff ring!
    float falloff = pow(max(dot(-n, v), 0.0), 4.2);
    float lit = 0.22 + 0.78 * smoothstep(-0.35, 0.72, dot(n, normalize(uSunDir)));
    gl_FragColor = vec4(uColor, falloff * lit * uOpacity);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const ringVertex = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const ringFragment = /* glsl */ `
  uniform sampler2D uMap;
  uniform vec3 uColor;
  uniform vec3 uSunDir;
  uniform vec3 uPlanetCenter;
  uniform float uPlanetRadius;
  uniform float uOpacity;
  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    vec4 tex = texture2D(uMap, vUv);
    // Analytic ray-sphere shadow cast by the planet across the rings
    vec3 oc = vWorldPos - uPlanetCenter;
    vec3 l = normalize(uSunDir);
    float t = dot(-oc, l);
    float shadow = 1.0;
    if (t > 0.0) {
      vec3 closest = oc + l * t;
      float d = length(closest);
      shadow = smoothstep(uPlanetRadius * 0.96, uPlanetRadius * 1.12, d);
    }
    vec3 color = tex.rgb * uColor * (0.09 + 0.91 * shadow);
    gl_FragColor = vec4(color, tex.a * uOpacity);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

function createOrbitTrack(rx: number, rz: number, segments = 160, color = 0xe5c158, opacity = 0.14) {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * rx, 0, Math.sin(a) * rz));
  }
  const geometry = new THREE.BufferGeometry().setFromPoints(pts);
  const material = new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false });
  return new THREE.Line(geometry, material);
}

export function createSpaceScene(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 140);
  camera.position.set(0, 0, 9.2);

  const ringTex = ringTexture();
  const loader = new THREE.TextureLoader();
  const photoReady = [false, false, false];
  const photos = ['/jupiter-map.jpg', '/mars-map.jpg', '/moon-map.jpg'].map((url, idx) =>
    loader.load(url, (tex) => {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      tex.colorSpace = THREE.SRGBColorSpace;
      photoReady[idx] = true;
      wake();
    }),
  );

  // --- Lighting (warm key + subtle graphite fill) ---
  const ambient = new THREE.AmbientLight(0x282620, 0.9);
  scene.add(ambient);
  const sunLight = new THREE.DirectionalLight(0xf3dfa0, 2.2);
  sunLight.position.set(-6, 3.2, 6);
  scene.add(sunLight);
  const backRimLight = new THREE.DirectionalLight(0x8e7c44, 0.55);
  backRimLight.position.set(6, -2.5, -5);
  scene.add(backRimLight);

  // --- Primary Planetary System Group ---
  const systemGroup = new THREE.Group();
  scene.add(systemGroup);

  const planetRadius = 1.75;
  const sunDir = new THREE.Vector3(-0.7, 0.34, 0.63).normalize();

  const planetUniforms = {
    uPhotoA: { value: photos[0] },
    uPhotoB: { value: photos[0] },
    uPhotoBlend: { value: 0 },
    uPhotoMix: { value: 0 },
    uTime: { value: 0 },
    uDeep: { value: palettes[0].deep.clone() },
    uMid: { value: palettes[0].mid.clone() },
    uLight: { value: palettes[0].light.clone() },
    uHigh: { value: palettes[0].high.clone() },
    uRim: { value: palettes[0].rim.clone() },
    uSunDir: { value: sunDir.clone() },
  };

  const planetMesh = new THREE.Mesh(
    new THREE.SphereGeometry(planetRadius, 96, 64),
    new THREE.ShaderMaterial({
      uniforms: planetUniforms,
      vertexShader: planetVertex,
      fragmentShader: planetFragment,
    }),
  );
  systemGroup.add(planetMesh);

  // Crisp atmospheric halo
  const haloUniforms = {
    uColor: { value: palettes[0].rim.clone() },
    uSunDir: { value: sunDir.clone() },
    uOpacity: { value: 0.72 },
  };
  const haloMesh = new THREE.Mesh(
    new THREE.SphereGeometry(planetRadius * 1.24, 64, 48),
    new THREE.ShaderMaterial({
      uniforms: haloUniforms,
      vertexShader: glowVertex,
      fragmentShader: glowFragment,
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      depthWrite: false,
    }),
  );
  systemGroup.add(haloMesh);

  // Multi-band translucent planetary rings with eclipse shadow
  const ringInner = 2.18;
  const ringOuter = 3.55;
  const ringGeo = new THREE.RingGeometry(ringInner, ringOuter, 192, 1);
  const ringPos = ringGeo.getAttribute('position');
  const ringUv = ringGeo.getAttribute('uv');
  for (let i = 0; i < ringPos.count; i++) {
    const r = Math.hypot(ringPos.getX(i), ringPos.getY(i));
    ringUv.setXY(i, (r - ringInner) / (ringOuter - ringInner), 0.5);
  }
  const ringUniforms = {
    uMap: { value: ringTex },
    uColor: { value: palettes[0].ring.clone() },
    uSunDir: { value: sunDir.clone() },
    uPlanetCenter: { value: new THREE.Vector3() },
    uPlanetRadius: { value: planetRadius },
    uOpacity: { value: 0.72 },
  };
  const ringMesh = new THREE.Mesh(
    ringGeo,
    new THREE.ShaderMaterial({
      uniforms: ringUniforms,
      vertexShader: ringVertex,
      fragmentShader: ringFragment,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  ringMesh.rotation.set(-1.2, 0.08, 0.28);
  systemGroup.add(ringMesh);

  // Fine dust particles orbiting inside the ring plane (no blocky crystals!)
  const dustRand = seededRandom(2026);
  const dustCount = 460;
  const dustPos = new Float32Array(dustCount * 3);
  const dustCol = new Float32Array(dustCount * 3);
  const cGold = new THREE.Color('#e5c158');
  const cAsh = new THREE.Color('#9c9684');
  for (let i = 0; i < dustCount; i++) {
    const angle = dustRand() * Math.PI * 2;
    const rad = ringInner + dustRand() * (ringOuter - ringInner);
    const spreadY = (dustRand() - 0.5) * 0.06;
    dustPos[i * 3] = Math.cos(angle) * rad;
    dustPos[i * 3 + 1] = Math.sin(angle) * rad;
    dustPos[i * 3 + 2] = spreadY;
    const mix = dustRand() > 0.72 ? cGold : cAsh;
    const shade = 0.35 + dustRand() * 0.55;
    dustCol[i * 3] = mix.r * shade;
    dustCol[i * 3 + 1] = mix.g * shade;
    dustCol[i * 3 + 2] = mix.b * shade;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  dustGeo.setAttribute('color', new THREE.BufferAttribute(dustCol, 3));
  const dustPoints = new THREE.Points(
    dustGeo,
    new THREE.PointsMaterial({
      size: 0.032,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    }),
  );
  ringMesh.add(dustPoints);

  // Hairline orbital tracks
  const innerOrbitGroup = new THREE.Group();
  innerOrbitGroup.rotation.set(0.28, 0.15, -0.22);
  innerOrbitGroup.add(createOrbitTrack(2.95, 2.55, 160, 0xe5c158, 0.13));
  systemGroup.add(innerOrbitGroup);

  const outerOrbitGroup = new THREE.Group();
  outerOrbitGroup.rotation.set(-0.22, 0.35, 0.31);
  outerOrbitGroup.add(createOrbitTrack(3.95, 3.25, 180, 0x9c988a, 0.11));
  systemGroup.add(outerOrbitGroup);

  // Orbiting Moon 1 (cratered stone)
  const moon1Mat = new THREE.MeshStandardMaterial({
    map: photos[2],
    color: 0xbcb5a2,
    roughness: 0.92,
    metalness: 0.06,
  });
  const moon1 = new THREE.Mesh(new THREE.SphereGeometry(0.22, 32, 24), moon1Mat);
  innerOrbitGroup.add(moon1);

  // Orbiting Moon 2 (dark graphite/amber sub-planet)
  const moon2Mat = new THREE.MeshStandardMaterial({
    map: photos[1],
    color: 0x9e8c60,
    roughness: 0.85,
    metalness: 0.12,
  });
  const moon2 = new THREE.Mesh(new THREE.SphereGeometry(0.14, 28, 20), moon2Mat);
  outerOrbitGroup.add(moon2);

  // --- Secondary Background Celestial Bodies ---
  // Distant quiet crescent planet far upper-left / mid depth
  const bgPlanetGroup = new THREE.Group();
  const bgPlanetUniforms = {
    uPhotoA: { value: photos[2] },
    uPhotoB: { value: photos[1] },
    uPhotoBlend: { value: 0.4 },
    uPhotoMix: { value: 0.55 },
    uTime: { value: 0 },
    uDeep: { value: new THREE.Color('#070706') },
    uMid: { value: new THREE.Color('#191815') },
    uLight: { value: new THREE.Color('#3f3b2f') },
    uHigh: { value: new THREE.Color('#9c8c5e') },
    uRim: { value: new THREE.Color('#d9bc62') },
    uSunDir: { value: sunDir.clone() },
  };
  const bgPlanet = new THREE.Mesh(
    new THREE.SphereGeometry(1.1, 48, 36),
    new THREE.ShaderMaterial({
      uniforms: bgPlanetUniforms,
      vertexShader: planetVertex,
      fragmentShader: planetFragment,
    }),
  );
  bgPlanetGroup.add(bgPlanet);
  bgPlanetGroup.position.set(-6.2, 3.8, -14);
  scene.add(bgPlanetGroup);

  // Tiny distant ringed planet silhouette far upper-right
  const farPlanetGroup = new THREE.Group();
  const farCore = new THREE.Mesh(
    new THREE.SphereGeometry(0.46, 32, 24),
    new THREE.MeshStandardMaterial({
      color: 0x26241f,
      roughness: 0.88,
      metalness: 0.1,
      emissive: 0x110e06,
    }),
  );
  const farRing = new THREE.Mesh(
    new THREE.RingGeometry(0.62, 0.96, 64),
    new THREE.MeshBasicMaterial({
      color: 0xbfa865,
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  farRing.rotation.set(-1.1, 0.15, 0.35);
  farPlanetGroup.add(farCore, farRing);
  farPlanetGroup.position.set(8.2, 3.9, -18);
  scene.add(farPlanetGroup);

  // --- Deep Layered Starfield (pure white + faint pale yellow, zero purple/blue) ---
  const starRand = seededRandom(8421);
  const starCount = 2600;
  const starPositions = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    starPositions[i * 3] = (starRand() - 0.5) * 90;
    starPositions[i * 3 + 1] = (starRand() - 0.5) * 58;
    starPositions[i * 3 + 2] = -12 - starRand() * 34;
    const b = 0.25 + Math.pow(starRand(), 1.8) * 0.72;
    const warm = starRand() > 0.65;
    starColors[i * 3] = b;
    starColors[i * 3 + 1] = b * (warm ? 0.92 : 0.98);
    starColors[i * 3 + 2] = b * (warm ? 0.7 : 0.95);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
  const stars = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true,
      depthWrite: false,
    }),
  );
  scene.add(stars);

  // --- Subtle Pointer Parallax ---
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  function onPointerMove(e: PointerEvent) {
    if (motion.matches) return;
    pointer.tx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
    pointer.ty = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    wake();
  }

  let width = 1;
  let height = 1;
  let worldWidth = 1;
  let worldHeight = 1;
  let sections: HTMLElement[] = [];
  let tops: number[] = [];
  let frame = 0;
  let disposed = false;
  let elapsed = 0;
  let lastTs = performance.now();

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (x: number) => Math.max(0, Math.min(1, x));

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, width < 800 ? 1.35 : 1.75));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    worldHeight = 2 * Math.tan(THREE.MathUtils.degToRad(36 / 2)) * 9.2;
    worldWidth = worldHeight * camera.aspect;
    sections = Array.from(document.querySelectorAll<HTMLElement>('[data-space-scene]'));
    tops = sections.map((section) => section.getBoundingClientRect().top + window.scrollY);
    render();
  }

  function pose(index: number) {
    if (width < 800) {
      const s = (worldWidth * (index === 0 ? 0.96 : 0.58)) / 6.8;
      return new THREE.Vector3(
        ((index === 0 ? 0.52 : 0.8) - 0.5) * worldWidth,
        (0.5 - (index === 0 ? 0.28 : 0.14)) * worldHeight,
        s,
      );
    }
    const xs = [0.74, 0.81, 0.84, 0.8, 0.82, 0.78];
    const ys = [0.49, 0.48, 0.44, 0.5, 0.47, 0.5];
    const scales = [0.96, 0.78, 0.72, 0.82, 0.76, 0.86];
    return new THREE.Vector3(
      ((xs[index] ?? 0.8) - 0.5) * worldWidth,
      (0.5 - (ys[index] ?? 0.5)) * worldHeight,
      scales[index] ?? 0.8,
    );
  }

  const tmpSunDir = new THREE.Vector3();
  const tmpCenter = new THREE.Vector3();

  function render() {
    if (disposed) return;

    // Determine active section & smooth blend ratio
    let index = 0;
    let blend = 0;
    for (let i = 1; i < tops.length; i++) {
      const start = tops[i] - height * 0.85;
      const end = tops[i] - height * 0.15;
      if (window.scrollY >= end) {
        index = i;
        continue;
      }
      if (window.scrollY >= start) {
        const raw = clamp((window.scrollY - start) / Math.max(1, end - start));
        blend = raw * raw * (3 - 2 * raw);
      }
      break;
    }
    if (motion.matches) {
      if (blend > 0.5) index++;
      blend = 0;
    }

    const next = Math.min(index + 1, palettes.length - 1);
    const pA = palettes[index];
    const pB = palettes[next];

    // Interpolate pose
    const poseA = pose(index);
    const poseB = pose(next);
    const px = THREE.MathUtils.lerp(poseA.x, poseB.x, blend);
    const py = THREE.MathUtils.lerp(poseA.y, poseB.y, blend);
    const sc = THREE.MathUtils.lerp(poseA.z, poseB.z, blend);

    // Smooth pointer sway
    pointer.x += (pointer.tx - pointer.x) * 0.045;
    pointer.y += (pointer.ty - pointer.y) * 0.045;

    const maxScroll = Math.max(1, document.documentElement.scrollHeight - height);
    const scrollFrac = clamp(window.scrollY / maxScroll);

    systemGroup.position.set(px - pointer.x * 0.18, py + pointer.y * 0.14, 0);
    systemGroup.scale.setScalar(sc);

    // Smooth planetary colors & surface mix
    planetUniforms.uDeep.value.copy(pA.deep).lerp(pB.deep, blend);
    planetUniforms.uMid.value.copy(pA.mid).lerp(pB.mid, blend);
    planetUniforms.uLight.value.copy(pA.light).lerp(pB.light, blend);
    planetUniforms.uHigh.value.copy(pA.high).lerp(pB.high, blend);
    planetUniforms.uRim.value.copy(pA.rim).lerp(pB.rim, blend);
    planetUniforms.uPhotoA.value = photos[pA.photoType];
    planetUniforms.uPhotoB.value = photos[pB.photoType];
    planetUniforms.uPhotoBlend.value = blend;
    const targetMix = THREE.MathUtils.lerp(
      photoReady[pA.photoType] ? pA.photoMix : 0,
      photoReady[pB.photoType] ? pB.photoMix : 0,
      blend,
    );
    planetUniforms.uPhotoMix.value = targetMix;

    const t = motion.matches ? 0 : elapsed;
    planetUniforms.uTime.value = t;
    bgPlanetUniforms.uTime.value = t * 0.6;

    // Gentle axial spin & ring tilt
    const tilt = THREE.MathUtils.lerp(pA.tilt, pB.tilt, blend);
    planetMesh.rotation.z = tilt * 0.5;
    planetMesh.rotation.y = 0.6 + t * 0.065 + scrollFrac * 1.4;

    const ringVis = THREE.MathUtils.lerp(pA.rings, pB.rings, blend);
    ringMesh.visible = ringVis > 0.02;
    ringMesh.rotation.set(-1.18 + Math.sin(t * 0.08) * 0.04, 0.08 + tilt * 0.35, 0.24 + tilt * 0.55);
    ringUniforms.uColor.value.copy(pA.ring).lerp(pB.ring, blend);
    ringUniforms.uOpacity.value = 0.72 * ringVis;
    dustPoints.rotation.z = t * 0.045;

    // Smooth sun angle sweep per section
    const lightAng = THREE.MathUtils.lerp(pA.lightAngle, pB.lightAngle, blend);
    tmpSunDir.set(Math.sin(lightAng), 0.34, Math.cos(lightAng)).normalize();
    planetUniforms.uSunDir.value.copy(tmpSunDir);
    haloUniforms.uSunDir.value.copy(tmpSunDir);
    haloUniforms.uColor.value.copy(planetUniforms.uRim.value);
    ringUniforms.uSunDir.value.copy(tmpSunDir);
    bgPlanetUniforms.uSunDir.value.copy(tmpSunDir);
    sunLight.position.copy(tmpSunDir).multiplyScalar(10);

    systemGroup.getWorldPosition(tmpCenter);
    ringUniforms.uPlanetCenter.value.copy(tmpCenter);
    ringUniforms.uPlanetRadius.value = planetRadius * sc;

    // Animate orbiting moons along their tracks
    const m1a = t * 0.22 + scrollFrac * 2.4 + 0.9;
    moon1.position.set(Math.cos(m1a) * 2.95, 0, Math.sin(m1a) * 2.55);
    moon1.rotation.y = t * 0.25;
    moon1Mat.color.copy(pA.moon).lerp(pB.moon, blend);

    const m2a = -t * 0.13 + scrollFrac * 1.8 + 3.4;
    moon2.position.set(Math.cos(m2a) * 3.95, 0, Math.sin(m2a) * 3.25);
    moon2.rotation.y = -t * 0.18;

    // Secondary distant planets gentle drift
    bgPlanetGroup.position.set(-5.8 + scrollFrac * 1.8 - pointer.x * 0.3, 3.4 - scrollFrac * 2.4 + pointer.y * 0.22, -14);
    bgPlanet.rotation.y = t * 0.03 + 1.2;

    farPlanetGroup.position.set(7.6 - scrollFrac * 2.6 - pointer.x * 0.22, 3.6 - scrollFrac * 1.6 + pointer.y * 0.16, -18);
    farPlanetGroup.rotation.y = -t * 0.04;

    // Starfield subtle parallax
    stars.position.x = -pointer.x * 0.35;
    stars.position.y = scrollFrac * 2.2 + pointer.y * 0.25;
    stars.rotation.z = t * 0.004;

    renderer.render(scene, camera);
  }

  function tick(ts: number) {
    if (disposed) return;
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    elapsed += dt;
    render();
    if (!document.hidden && !motion.matches) {
      frame = requestAnimationFrame(tick);
    } else {
      frame = 0;
    }
  }

  function wake() {
    if (disposed || document.hidden) return;
    if (motion.matches) {
      render();
      return;
    }
    if (!frame) {
      lastTs = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('scroll', wake, { passive: true });
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  motion.addEventListener('change', wake);
  document.addEventListener('visibilitychange', wake);

  const observer = new ResizeObserver(resize);
  const main = document.querySelector('main');
  if (main) observer.observe(main);

  wake();

  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    window.removeEventListener('resize', resize);
    window.removeEventListener('scroll', wake);
    window.removeEventListener('pointermove', onPointerMove);
    motion.removeEventListener('change', wake);
    observer.disconnect();
    document.removeEventListener('visibilitychange', wake);
    scene.traverse((object) => {
      if (object instanceof THREE.Mesh || object instanceof THREE.Points || object instanceof THREE.Line) {
        object.geometry.dispose();
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        materials.forEach((material) => material.dispose());
      }
    });
    ringTex.dispose();
    photos.forEach((photo) => photo.dispose());
    renderer.dispose();
  };
}
