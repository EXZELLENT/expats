// Dotted three.js globe, built as its own file (dist/globe.js) and loaded only when the reach section
// comes near the screen. Exposes window.ExpatsGlobe.mount(el, opts) -> { update(opts), destroy() }.
import {
  AdditiveBlending, BackSide, BufferAttribute, BufferGeometry, Color, Group, Line, Mesh, MeshBasicMaterial,
  PerspectiveCamera, Points, QuadraticBezierCurve3, Scene, ShaderMaterial, SphereGeometry, Vector3, WebGLRenderer,
} from 'three';
import { CENTRES, LAND_DOTS } from '../data/geo.js';

const R = 1;

function toXYZ(lat, lon, r = R) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return new Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
}

function landPositions() {
  const bin = atob(LAND_DOTS);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const ll = new Int16Array(bytes.buffer);
  const pos = new Float32Array((ll.length / 2) * 3);
  for (let i = 0; i < ll.length; i += 2) {
    const v = toXYZ(ll[i] / 100, ll[i + 1] / 100, R * 1.002);
    pos.set([v.x, v.y, v.z], (i / 2) * 3);
  }
  return pos;
}

/** Round, soft-edged points with per-point size and colour. */
function dotMaterial({ opacity = 1, additive = false } = {}) {
  return new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: additive ? AdditiveBlending : undefined,
    uniforms: { uPx: { value: 1 }, uOpacity: { value: opacity }, uTime: { value: 0 } },
    vertexShader: `
      attribute float size; attribute vec3 tint; attribute float pulse;
      uniform float uPx; uniform float uTime;
      varying vec3 vTint; varying float vFacing; varying float vPulse;
      void main() {
        vTint = tint; vPulse = pulse;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vec3 n = normalize(mat3(modelViewMatrix) * normalize(position));
        vFacing = dot(n, normalize(-mv.xyz));
        float beat = pulse > 0.5 ? 1.0 + 0.35 * sin(uTime * 2.4 + position.x * 9.0) : 1.0;
        gl_PointSize = size * uPx * beat * (3.2 / -mv.z);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform float uOpacity;
      varying vec3 vTint; varying float vFacing; varying float vPulse;
      void main() {
        if (vFacing < 0.02) discard; // far side of the globe
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        float a = smoothstep(0.5, 0.36, d) * uOpacity * smoothstep(0.02, 0.3, vFacing);
        gl_FragColor = vec4(vTint, a);
      }`,
  });
}

function pointCloud(list, material) {
  const g = new BufferGeometry();
  const pos = new Float32Array(list.length * 3);
  const size = new Float32Array(list.length);
  const tint = new Float32Array(list.length * 3);
  const pulse = new Float32Array(list.length);
  list.forEach((p, i) => {
    pos.set([p.v.x, p.v.y, p.v.z], i * 3);
    size[i] = p.size;
    tint.set([p.color.r, p.color.g, p.color.b], i * 3);
    pulse[i] = p.pulse ? 1 : 0;
  });
  g.setAttribute('position', new BufferAttribute(pos, 3));
  g.setAttribute('size', new BufferAttribute(size, 1));
  g.setAttribute('tint', new BufferAttribute(tint, 3));
  g.setAttribute('pulse', new BufferAttribute(pulse, 1));
  return new Points(g, material);
}

/** An arc from a country to Germany with a bright pulse travelling along it. */
function arcLine(from, to, color, offset) {
  const mid = from.clone().add(to).multiplyScalar(0.5);
  const lift = 1 + Math.min(0.3, from.distanceTo(to) * 0.2);
  mid.normalize().multiplyScalar(lift);
  const pts = new QuadraticBezierCurve3(from, mid, to).getPoints(64);
  const g = new BufferGeometry().setFromPoints(pts);
  const t = new Float32Array(pts.length);
  for (let i = 0; i < pts.length; i++) t[i] = i / (pts.length - 1);
  g.setAttribute('t', new BufferAttribute(t, 1));
  const m = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uTime: { value: 0 }, uColor: { value: color }, uOffset: { value: offset } },
    vertexShader: 'attribute float t; varying float vT; void main(){ vT = t; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `
      uniform float uTime; uniform vec3 uColor; uniform float uOffset; varying float vT;
      void main(){
        float head = fract(uTime * 0.16 + uOffset) * 1.6 - 0.3;
        float glow = smoothstep(0.28, 0.0, abs(vT - head)) * step(vT, head + 0.02);
        gl_FragColor = vec4(uColor, 0.16 + 0.84 * glow);
      }`,
  });
  return new Line(g, m);
}

function readColors(el) {
  const probe = document.createElement('span');
  probe.style.display = 'none';
  el.appendChild(probe);
  const get = (v) => { probe.style.color = `var(${v})`; return new Color(getComputedStyle(probe).color); };
  const c = { brand: get('--brand'), honey: get('--honey'), clay: get('--clay'), sage: get('--sage'), surface: get('--surface'), line: get('--line'), ink: get('--ink') };
  probe.remove();
  c.dark = document.documentElement.dataset.theme === 'dark' || (!document.documentElement.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches);
  return c;
}

function mount(el, initial) {
  let opts = initial;
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.domElement.setAttribute('aria-hidden', 'true');
  renderer.domElement.style.cssText = 'width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab';
  el.appendChild(renderer.domElement);

  const scene = new Scene();
  const camera = new PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(0, 0, 4.3);

  const tilt = new Group();
  const spin = new Group();
  tilt.add(spin);
  scene.add(tilt);
  tilt.rotation.x = 0.72;

  const sphere = new Mesh(new SphereGeometry(R, 64, 48), new MeshBasicMaterial());
  spin.add(sphere);

  const halo = new Mesh(
    new SphereGeometry(R * 1.13, 64, 48),
    new ShaderMaterial({
      side: BackSide, transparent: true, depthWrite: false, blending: AdditiveBlending,
      uniforms: { uColor: { value: new Color() }, uStrength: { value: 1 } },
      vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position,1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
      fragmentShader: 'uniform vec3 uColor; uniform float uStrength; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(clamp(-dot(vN, vV) * 2.1, 0.0, 1.0), 1.8); gl_FragColor = vec4(uColor, f * uStrength); }',
    }),
  );
  scene.add(halo);

  const landGeo = new BufferGeometry();
  const landPos = landPositions();
  const n = landPos.length / 3;
  landGeo.setAttribute('position', new BufferAttribute(landPos, 3));
  landGeo.setAttribute('size', new BufferAttribute(new Float32Array(n).fill(1.45), 1));
  landGeo.setAttribute('tint', new BufferAttribute(new Float32Array(n * 3), 3));
  landGeo.setAttribute('pulse', new BufferAttribute(new Float32Array(n), 1));
  const landMat = dotMaterial({ opacity: 0.9 });
  spin.add(new Points(landGeo, landMat));

  let overlay = new Group();
  spin.add(overlay);
  const markerMat = dotMaterial({ opacity: 1 });
  const arcs = [];

  const germany = toXYZ(51.2, 10.4);
  const facing = -Math.atan2(germany.x, germany.z);
  spin.rotation.y = facing;

  function build() {
    const c = readColors(el);
    renderer.setClearColor(0x000000, 0);
    sphere.material.color = c.dark ? c.surface.clone().lerp(new Color('#000000'), 0.25) : c.surface.clone().lerp(c.brand, 0.04);
    halo.material.uniforms.uColor.value = c.brand.clone();
    halo.material.uniforms.uStrength.value = c.dark ? 0.6 : 0.35;
    const landColor = c.dark ? c.brand.clone().lerp(new Color('#ffffff'), 0.25) : c.brand.clone().lerp(c.line, 0.35);
    const tint = landGeo.getAttribute('tint');
    for (let i = 0; i < n; i++) tint.setXYZ(i, landColor.r, landColor.g, landColor.b);
    tint.needsUpdate = true;

    spin.remove(overlay);
    overlay.traverse((o) => { o.geometry?.dispose(); if (o.material && o.material !== markerMat) o.material.dispose(); });
    overlay = new Group();
    arcs.length = 0;
    spin.add(overlay);

    const markers = [];
    const home = (opts.cities || []).find((x) => x.home) || { lat: 51.756, lon: 14.333 };
    const homeV = toXYZ(home.lat, home.lon, R * 1.004);
    for (const city of opts.cities || []) {
      markers.push({ v: toXYZ(city.lat, city.lon, R * 1.006), size: city.home ? 9 : 5.5, color: city.home ? c.honey : c.ink.clone().lerp(c.brand, c.dark ? 0.2 : 0.55), pulse: city.home });
    }
    const origins = (opts.origins || []).filter((o) => CENTRES[o.code]);
    const max = Math.max(1, ...origins.map((o) => o.value || 1));
    origins.forEach((o, i) => {
      const [lat, lon] = CENTRES[o.code];
      const v = toXYZ(lat, lon, R * 1.006);
      const scale = o.value ? Math.sqrt(o.value / max) : 0.45;
      markers.push({ v, size: 4.5 + 9 * scale, color: c.clay, pulse: i < 6 });
      if (i < 14 && v.distanceTo(homeV) > 0.12) {
        const arc = arcLine(toXYZ(lat, lon, R * 1.004), homeV, c.dark ? c.clay.clone().lerp(c.honey, 0.35) : c.clay.clone(), (i * 0.137) % 1);
        arcs.push(arc);
        overlay.add(arc);
      }
    });
    overlay.add(pointCloud(markers, markerMat));
  }

  function resize() {
    const w = el.clientWidth || 1;
    const h = el.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const px = renderer.getPixelRatio() * Math.min(w, h) / 420;
    landMat.uniforms.uPx.value = px;
    markerMat.uniforms.uPx.value = px;
  }

  // Drag to turn; it drifts back to its gentle sway afterwards.
  let drag = null;
  let userYaw = 0;
  let userPitch = 0;
  const down = (e) => { drag = { x: e.clientX, y: e.clientY, yaw: userYaw, pitch: userPitch }; renderer.domElement.style.cursor = 'grabbing'; renderer.domElement.setPointerCapture?.(e.pointerId); };
  const move = (e) => {
    if (!drag) return;
    userYaw = drag.yaw + (e.clientX - drag.x) * 0.006;
    userPitch = Math.max(-0.5, Math.min(0.5, drag.pitch + (e.clientY - drag.y) * 0.004));
    if (opts.reduced) frame(performance.now());
  };
  const up = () => { drag = null; renderer.domElement.style.cursor = 'grab'; };
  renderer.domElement.addEventListener('pointerdown', down);
  window.addEventListener('pointermove', move);
  window.addEventListener('pointerup', up);

  let raf = 0;
  let visible = true;
  const t0 = performance.now();
  function frame(now) {
    const t = (now - t0) / 1000;
    if (!drag && !opts.reduced) { userYaw *= 0.985; userPitch *= 0.985; }
    const sway = opts.reduced ? 0 : Math.sin(t * 0.11) * 0.75;
    spin.rotation.y = facing + sway + userYaw;
    tilt.rotation.x = 0.72 + userPitch;
    for (const a of arcs) a.material.uniforms.uTime.value = t;
    markerMat.uniforms.uTime.value = opts.reduced ? 0 : t;
    renderer.render(scene, camera);
  }
  function loop(now) {
    frame(now);
    raf = visible && !opts.reduced && !document.hidden ? requestAnimationFrame(loop) : 0;
  }
  const start = () => { if (!raf) raf = requestAnimationFrame(loop); };

  const ro = new ResizeObserver(() => { resize(); frame(performance.now()); });
  ro.observe(el);
  const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) start(); });
  io.observe(el);
  const onVis = () => { if (!document.hidden) start(); };
  document.addEventListener('visibilitychange', onVis);
  const mo = new MutationObserver(() => { build(); frame(performance.now()); });
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  build();
  resize();
  frame(performance.now());
  start();

  return {
    update(next) { opts = { ...opts, ...next }; build(); frame(performance.now()); start(); },
    destroy() {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect(); mo.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose?.(); });
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}

window.ExpatsGlobe = { mount };
