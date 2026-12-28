// The camera in the rooms. The whole room turns as one solid piece: the side under the pointer goes inward, and every
// straight line stays straight (sliding points by their depth bent the round vault and the door frames). The depth map
// serves the light instead: a warm lamp follows the pointer and near things catch more of it. One room rises over the
// last behind a brass edge, as a shutter does.
// Without WebGL, on phones, or when motion is switched off, the pictures below the canvas do the same work standing still.

const VERT = `#version 300 es
in vec2 p; out vec2 v; void main() { v = vec2(p.x * .5 + .5, .5 - p.y * .5); gl_Position = vec4(p, 0., 1.); }`;
const FRAG = `#version 300 es
precision highp float; in vec2 v; out vec4 o;
uniform sampler2D A, dA, B, dB; uniform vec4 fA, fB; uniform vec2 ptr, px, lamp; uniform float pushA, pushB, k, glow;
const float F = 1.1; // the lens, in picture widths
vec3 shot(sampler2D t, sampler2D d, vec4 f, float push) {
  float a = px.x / px.y; vec2 sn = sin(ptr), cs = cos(ptr);
  vec3 ex = vec3(cs.x, 0., sn.x), ey = vec3(-sn.x * sn.y, cs.y, cs.x * sn.y), n = cross(ex, ey), r = vec3((v - .5) * vec2(1., a), F);
  vec3 p = r * (F * n.z / dot(r, n)) - vec3(0., 0., F);
  vec2 q = (.5 + vec2(dot(p, ex), dot(p, ey) / a) * (1. - push)) * f.xy + f.zw, l = (v - lamp) * vec2(1., a);
  return texture(t, q).rgb * (1. + glow * exp(-dot(l, l) * 14.) * (.35 + texture(d, q).r));
}
void main() {
  float edge = 1. - k, y = (v.y - edge) / px.y;
  if (k > 0. && y > 0.) { o = vec4(shot(B, dB, fB, pushB), 1.); if (y < 3.) o.rgb = mix(o.rgb, vec3(1., .82, .5), .9); return; }
  vec3 c = shot(A, dA, fA, pushA);
  if (k > 0.) c *= 1. - .55 * exp(y / 60.) * smoothstep(0., .08, k);
  o = vec4(c, 1.);
}`;

const FOCUS = [0.72, 0.56]; // what stays in view when the window is not 16:9: the counter, not the bare wall
export const cinemaWorks = () => window.matchMedia('(min-width: 821px) and (hover: hover) and (prefers-reduced-motion: no-preference)').matches;

export function makeCinema(canvas, imgs, depths, focus = FOCUS) {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; };
  let u;
  const setup = () => {
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return false;
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const at = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    u = Object.fromEntries(['A', 'dA', 'B', 'dB', 'fA', 'fB', 'ptr', 'px', 'pushA', 'pushB', 'k', 'lamp', 'glow'].map((n) => [n, gl.getUniformLocation(pr, n)]));
    gl.uniform1i(u.A, 0); gl.uniform1i(u.dA, 1); gl.uniform1i(u.B, 2); gl.uniform1i(u.dB, 3); return true;
  };
  if (!setup()) return null;

  const rooms = new Map(); // what is on the card now: the room on screen and its neighbours
  const texture = (bmp) => {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, bmp);
    for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
    return t;
  };
  const load = async (i) => {
    if (rooms.has(i) || !imgs[i]) return;
    const r = { ready: false }; rooms.set(i, r);
    try {
      await imgs[i].decode();
      const d = new Image(); d.src = depths[i]; await d.decode();
      const [pic, dep] = await Promise.all([createImageBitmap(imgs[i]), createImageBitmap(d)]);
      if (dead || rooms.get(i) !== r) return;
      r.pic = texture(pic); r.dep = texture(dep); r.w = pic.width; r.h = pic.height; r.ready = true; pic.close(); dep.close(); kick();
    } catch { rooms.delete(i); }
  };
  const want = (i) => {
    for (const [j, r] of rooms) if (Math.abs(j - i) > 2) { if (r.ready) { gl.deleteTexture(r.pic); gl.deleteTexture(r.dep); } rooms.delete(j); }
    load(i); load(i + 1); if (i) load(i - 1);
  };

  const S = { a: 0, b: -1, k: 0, on: false }, aim = [0, 0], eye = [0, 0];
  let raf = 0, dead = false, lost = false, last = 0, since = 0, moved = 0, light = 0, W = 0, H = 0;
  const size = () => { const d = Math.min(2, window.devicePixelRatio || 1); W = Math.round(canvas.clientWidth * d); H = Math.round(canvas.clientHeight * d); if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; } gl.viewport(0, 0, W, H); };
  const fit = (r) => { const s = Math.min((W / H) / (r.w / r.h), 1), q = Math.min((r.w / r.h) / (W / H), 1); return [s, q, (1 - s) * focus[0], (1 - q) * focus[1]]; };
  const bind = (n, t) => { gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, t); };
  const frame = (now) => {
    raf = 0; if (dead || lost || !S.on) return;
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; since += dt;
    const A = rooms.get(S.a), B = S.b < 0 ? null : rooms.get(S.b), ok = A?.ready && (!B || B.ready) && (S.b < 0 || B);
    canvas.style.opacity = ok ? 1 : 0; // until then the plain picture under it shows
    for (const i of [0, 1]) eye[i] += (aim[i] - eye[i]) * (1 - Math.exp(-dt * 3.2));
    if (moved) light += (0.12 - light) * (1 - Math.exp(-dt * 2.4));
    if (ok) {
      if (!W) size();
      // on arrival the camera walks in for a few seconds and comes to rest
      const walk = 1 - Math.exp(-since * 0.42), Bs = B || A;
      bind(0, A.pic); bind(1, A.dep); bind(2, Bs.pic); bind(3, Bs.dep);
      gl.uniform4f(u.fA, ...fit(A)); gl.uniform4f(u.fB, ...fit(Bs)); gl.uniform2f(u.px, 1 / W, 1 / H);
      gl.uniform2f(u.ptr, eye[0] * 0.08, eye[1] * 0.042); gl.uniform2f(u.lamp, eye[0] * 0.5 + 0.5, eye[1] * 0.5 + 0.5); gl.uniform1f(u.glow, light);
      gl.uniform1f(u.pushA, 0.052 + walk * 0.015 + S.k * 0.07); gl.uniform1f(u.pushB, 0.052 + (1 - S.k) * 0.07); gl.uniform1f(u.k, S.k);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    if (since < 11 || now - moved < 2500 || Math.abs(aim[0] - eye[0]) + Math.abs(aim[1] - eye[1]) > 0.002) kick();
  };
  const kick = () => { if (!raf && !dead && !lost && S.on) raf = requestAnimationFrame(frame); };
  const move = (e) => { aim[0] = (e.clientX / window.innerWidth) * 2 - 1; aim[1] = (e.clientY / window.innerHeight) * 2 - 1; moved = performance.now(); kick(); };
  const ro = new ResizeObserver(() => { if (!lost) size(); kick(); }); ro.observe(canvas);
  window.addEventListener('pointermove', move, { passive: true });
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); lost = true; rooms.clear(); canvas.style.opacity = 0; });
  // a busy graphics card can take the canvas away; the still picture stands in until it is given back
  canvas.addEventListener('webglcontextrestored', () => { if (dead || !setup()) return; lost = false; size(); want(S.a); kick(); });
  return {
    /** Room `at` (2.4 is room 2 with room 3 four tenths of the way up), seen or not. */
    show(at, k, on) {
      if (!on) { S.on = false; return; }
      if (!S.on) { S.on = true; since = 0; last = performance.now(); }
      if (at !== S.a) { S.a = at; since = 0; }
      S.k = k; S.b = k > 0 ? at + 1 : -1; if (!lost) want(at); kick();
    },
    stop() { dead = true; ro.disconnect(); window.removeEventListener('pointermove', move); if (raf) cancelAnimationFrame(raf); gl.getExtension('WEBGL_lose_context')?.loseContext(); },
  };
}
