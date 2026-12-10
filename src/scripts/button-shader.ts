// Hover-шейдер Primary Button. Перенесено з Framer (компонент Shader):
// анімована турбулентність у палітрі + «відштовхування» візерунка курсором (push buffer).

const VERT = `#version 300 es
precision highp float;
in vec2 a_position;
in vec2 a_texCoord;
out vec2 v_uv;
void main() {
  v_uv = a_texCoord;
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

const UNIFORMS = `
#define NUM_COLORS 8
uniform vec4 u_colors[NUM_COLORS];
uniform int u_colors_length;
uniform float u_seed;
uniform float u_speed;
uniform float u_loop;
uniform float u_scale;
uniform float u_turbAmp;
uniform float u_turbFreq;
uniform float u_turbIter;
uniform float u_waveFreq;
uniform float u_distBias;
uniform float u_jellify;
uniform float u_mousePush;
uniform float u_mouseRadius;
uniform float u_mouseStretch;
uniform float u_mousePersist;
uniform float u_ditherMode;
uniform float u_dither;
uniform float u_exposure;
uniform float u_contrast;
uniform float u_saturation;
uniform sampler2D u_push_buffer;
uniform float u_time;
uniform vec2 u_resolution;
uniform float u_deltaTime;
uniform float u_pixelRatio;
uniform vec4 u_mousePosition;
uniform float u_mouseHover;
`;

const FRAG_MAIN = `#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 fragColor;
${UNIFORMS}
const float GOLDEN_ANGLE = 2.3999632;
const float TAU = 6.28318530;

uvec3 hash3(uvec3 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return v;
}
vec3 seedRandom(float seedVal) {
  uvec3 s = uvec3(floatBitsToUint(seedVal), floatBitsToUint(seedVal * 1.5 + 7.31), floatBitsToUint(seedVal * 2.7 + 13.37));
  s = hash3(s);
  return vec3(s) / float(0xFFFFFFFFu);
}
vec3 toLinear(vec3 c) { return pow(c, vec3(2.2)); }
vec3 toSrgb(vec3 c) { return pow(clamp(c, 0.0, 1.0), vec3(0.4545)); }
vec3 linearToOklab(vec3 c) {
  float l = 0.4122214708 * c.r + 0.5363325363 * c.g + 0.0514459929 * c.b;
  float m = 0.2119034982 * c.r + 0.6806995451 * c.g + 0.1073969566 * c.b;
  float s = 0.0883024619 * c.r + 0.2817188376 * c.g + 0.6299787005 * c.b;
  l = pow(max(l, 0.0), 1.0/3.0); m = pow(max(m, 0.0), 1.0/3.0); s = pow(max(s, 0.0), 1.0/3.0);
  return vec3(
    0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s);
}
vec3 oklabToLinear(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  return vec3(
    +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s);
}
vec3 oklabToLch(vec3 lab) { return vec3(lab.x, length(lab.yz), atan(lab.z, lab.y)); }
vec3 lchToOklab(vec3 lch) { return vec3(lch.x, lch.y * cos(lch.z), lch.y * sin(lch.z)); }
vec3 mixLch(vec3 lab0, vec3 lab1, float t) {
  vec3 lch0 = oklabToLch(lab0); vec3 lch1 = oklabToLch(lab1);
  if (lch0.y < 0.05) lch0.z = lch1.z;
  if (lch1.y < 0.05) lch1.z = lch0.z;
  float dh = lch1.z - lch0.z;
  if (dh > 3.14159265) dh -= 6.28318530;
  if (dh < -3.14159265) dh += 6.28318530;
  return lchToOklab(vec3(mix(lch0.x, lch1.x, t), mix(lch0.y, lch1.y, t), lch0.z + dh * t));
}
vec3 getColor(int idx) {
  if (u_colors_length < 1) return vec3(0.0);
  return u_colors[clamp(idx, 0, u_colors_length - 1)].rgb;
}
vec3 paletteN(float t, int count) {
  if (count < 1) return vec3(0.0);
  if (count < 2) return toLinear(getColor(0));
  float segmentSize = 1.0 / float(count - 1);
  t = clamp(t, 0.0, 1.0);
  int idx = min(int(floor(t / segmentSize)), count - 2);
  float localT = clamp((t - float(idx) * segmentSize) / segmentSize, 0.0, 1.0);
  vec3 lab0 = linearToOklab(toLinear(getColor(idx)));
  vec3 lab1 = linearToOklab(toLinear(getColor(idx + 1)));
  return oklabToLinear(mixLch(lab0, lab1, localT));
}
float IGN(vec2 uv) { return fract(52.9829189 * fract(dot(uv, vec2(0.06711056, 0.00583715)))); }
float quickNoise(vec2 I) { return fract(sin(dot(I, vec2(12.9898, 78.233))) * 43758.5453); }
float getDither(vec2 I, float mode) {
  if (mode < 0.5) return 0.5;
  if (mode < 1.5) return IGN(I);
  return quickNoise(I);
}
vec3 softGamutMap(vec3 linearRgb) {
  float maxC = max(linearRgb.r, max(linearRgb.g, linearRgb.b));
  float minC = min(linearRgb.r, min(linearRgb.g, linearRgb.b));
  if (minC >= 0.0 && maxC <= 1.0) return linearRgb;
  vec3 lab = linearToOklab(max(linearRgb, 0.0));
  float L = clamp(lab.x, 0.0, 1.0);
  float C = length(lab.yz);
  float h = atan(lab.z, lab.y);
  float maxChroma = 0.4 * (1.0 - pow(abs(2.0 * L - 1.0), 2.0));
  if (C > maxChroma * 0.7) {
    float knee = maxChroma * 0.7;
    C = knee + (maxChroma - knee) * tanh((C - knee) / (maxChroma - knee + 0.001));
  }
  return clamp(oklabToLinear(vec3(L, C * cos(h), C * sin(h))), 0.0, 1.0);
}
vec3 applyContrastSaturation(vec3 linearRgb, float contrast, float saturation) {
  vec3 lab = linearToOklab(linearRgb);
  float C = length(lab.yz);
  float h = atan(lab.z, lab.y);
  lab.x = clamp((lab.x - 0.5) * contrast + 0.5, 0.0, 1.0);
  C *= saturation;
  lab.y = C * cos(h); lab.z = C * sin(h);
  return oklabToLinear(lab);
}
void main() {
  vec2 fragCoord = v_uv * u_resolution;
  vec2 r = u_resolution;
  vec2 p = (fragCoord * 2.0 - r) / r.y;
  int colorCount = u_colors_length;
  if (colorCount < 1) { fragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }

  float t = u_time * 0.3;
  float looping = step(0.5, u_loop);
  float phase = TAU * u_time / max(u_loop, 0.01);
  float radius = u_loop * u_speed * 0.3 / TAU;
  float tA = sin(phase) * radius;
  float tB = (1.0 - cos(phase)) * radius;

  vec3 seedOffset = seedRandom(u_seed);
  vec3 seedOffset2 = seedRandom(u_seed + 100.0);
  float seedAngle = u_seed * GOLDEN_ANGLE;
  vec2 seedPhase = (seedOffset2.xy - 0.5) * TAU;
  float cs = cos(seedAngle);
  float sn = sin(seedAngle);
  mat2 rot = mat2(cs, -sn, sn, cs);
  p = rot * p;

  vec2 pushField = texture(u_push_buffer, v_uv).xy;
  p -= rot * pushField * 2.0;

  float dither = getDither(floor(fragCoord / u_pixelRatio), u_ditherMode);

  float totalVal = 0.0;
  float totalWeight = 0.0;
  int turbIter = int(u_turbIter);
  float freq = 1.0 / max(u_turbFreq, 0.01);

  for (float i = 0.0; i < 4.0; i++) {
    float eph = i / 4.0;
    vec2 q = p * u_scale;
    float sq = eph * eph;
    if (u_jellify > 0.5) q.yx *= mix(1.0, 0.5, 1.0 - exp(-sq));
    float a = seedPhase.x;
    float d = seedPhase.y;
    for (int j = 2; j < 13; j++) {
      if (j >= turbIter) break;
      float fj = float(j);
      float t1 = mix(t * u_speed, tA, looping);
      float t2 = mix(t * u_speed, tB, looping);
      q += u_turbAmp * sin(q.yx / freq * fj + t1 + vec2(a, d) + seedOffset.xy * fj) / fj;
      a += cos(fj + d * 1.2 + q.x * 2.0 - t1 + seedOffset2.z + t2 * 0.3 * looping);
      d += sin(fj * q.y + a + seedOffset.z + t1 + seedOffset2.y + t2 * 0.3 * looping);
    }
    float v = 0.5 + 0.5 * sin(length(q.yx + vec2(a, d) * 0.2) * u_waveFreq + i * i + seedOffset.x);
    float weight = smoothstep(0.0, 0.5, eph) * smoothstep(1.0, 0.5, eph);
    totalVal += v * weight;
    totalWeight += weight;
  }

  float val = totalVal / totalWeight;
  val = clamp((val - 0.3) / 0.4, 0.0, 1.0);
  val = pow(val, exp(-u_distBias));
  val = clamp(val + (dither - 0.5) * u_dither, 0.0, 1.0);

  vec3 col = paletteN(val, colorCount);
  col *= u_exposure;
  col = applyContrastSaturation(col, u_contrast, u_saturation);
  col = softGamutMap(col);
  col = toSrgb(col);
  fragColor = vec4(col, 1.0);
}`;

const FRAG_PUSH = `#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 fragColor;
${UNIFORMS}
void main() {
  float aspect = u_resolution.x / u_resolution.y;
  vec2 aspectFix = vec2(aspect, 1.0);
  vec2 texel = 1.0 / u_resolution;

  vec4 prev = texture(u_push_buffer, v_uv);
  vec2 c  = prev.xy;
  vec2 nl = texture(u_push_buffer, v_uv - vec2(texel.x, 0.0)).xy;
  vec2 nr = texture(u_push_buffer, v_uv + vec2(texel.x, 0.0)).xy;
  vec2 nd = texture(u_push_buffer, v_uv - vec2(0.0, texel.y)).xy;
  vec2 nu = texture(u_push_buffer, v_uv + vec2(0.0, texel.y)).xy;

  vec2 blurred = (nl + nr + nd + nu) * 0.25;
  vec2 field = mix(c, blurred, 0.12);

  float r = clamp(u_deltaTime * 60.0, 0.0, 3.0);
  float decay = pow(mix(0.86, 0.985, clamp(u_mousePersist, 0.0, 1.0)), r);
  field *= decay;

  vec2 rawVel = u_mousePosition.zw * aspectFix * u_mouseHover;
  float smoothK = 1.0 - pow(0.75, r);
  vec2 mouseVel = mix(prev.zw, rawVel, smoothK);

  float speed = length(mouseVel);
  float brush = max(u_mouseRadius * 0.1, 0.001);
  float speedPerSec = speed / max(u_deltaTime, 1e-4);
  float moving = 1.0 - exp(-speedPerSec * 0.5);

  vec2 dir = speed > 1e-5 ? mouseVel / speed : vec2(1.0, 0.0);
  vec2 ortho = vec2(-dir.y, dir.x);
  vec2 toMouse = (v_uv - u_mousePosition.xy) * aspectFix;

  float along = dot(toMouse, dir);
  float across = dot(toMouse, ortho);
  float ra = brush * (1.0 + u_mouseStretch * moving);
  float rb = brush;
  float d2 = (along * along) / (ra * ra) + (across * across) / (rb * rb);
  float falloff = exp(-d2);

  field += mouseVel * falloff * (u_mousePush * 0.1) * u_mouseHover;
  field = clamp(field, -1.0, 1.0);
  fragColor = vec4(field, mouseVel);
}`;

// Параметри, зняті з Framer-кнопки
const PARAMS: Record<string, number> = {
  u_seed: 750, u_speed: 2, u_loop: 0, u_scale: 2,
  u_turbAmp: 1, u_turbFreq: 0.5, u_turbIter: 6, u_waveFreq: 0.3,
  u_distBias: 0, u_jellify: 0,
  u_mousePush: 0.5, u_mouseRadius: 1, u_mouseStretch: 0, u_mousePersist: 0.8,
  u_ditherMode: 0, u_dither: 0.1,
  u_exposure: 1.1, u_contrast: 1.1, u_saturation: 1,
};

function cssColors(el: Element): number[] {
  const style = getComputedStyle(el);
  const out: number[] = [];
  for (let i = 1; i <= 8; i++) {
    const hex = style.getPropertyValue(`--shader-color-${i}`).trim();
    if (!/^#[0-9a-f]{6}$/i.test(hex)) break;
    const n = parseInt(hex.slice(1), 16);
    out.push(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255, 1);
  }
  return out;
}

function program(gl: WebGL2RenderingContext, frag: string) {
  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? '');
    return s;
  };
  const p = gl.createProgram()!;
  gl.attachShader(p, compile(gl.VERTEX_SHADER, VERT));
  gl.attachShader(p, compile(gl.FRAGMENT_SHADER, frag));
  gl.bindAttribLocation(p, 0, 'a_position');
  gl.bindAttribLocation(p, 1, 'a_texCoord');
  gl.linkProgram(p);
  const loc = new Map<string, WebGLUniformLocation | null>();
  const u = (name: string) => {
    if (!loc.has(name)) loc.set(name, gl.getUniformLocation(p, name));
    return loc.get(name)!;
  };
  return { p, u };
}

// WebGL створюється лише при першому наведенні/натисканні: без компіляції шейдерів під час завантаження сторінки
// Браузер тримає ~16 WebGL-контекстів: якщо найстаріший відібрано — замінюємо полотно новим і знову чекаємо наведення
export function initButtonShader(trigger: HTMLElement, canvas: HTMLCanvasElement) {
  const first = () => {
    trigger.removeEventListener('pointerenter', first);
    trigger.removeEventListener('pointerdown', first);
    setup(trigger, canvas, () => {
      const fresh = canvas.cloneNode() as HTMLCanvasElement;
      canvas.replaceWith(fresh);
      initButtonShader(trigger, fresh);
    })?.();
  };
  trigger.addEventListener('pointerenter', first);
  trigger.addEventListener('pointerdown', first);
}

function setup(trigger: HTMLElement, canvas: HTMLCanvasElement, onLost: () => void) {
  const gl = canvas.getContext('webgl2', { premultipliedAlpha: false });
  if (!gl) return;
  let lost = false;
  canvas.addEventListener('webglcontextlost', () => {
    lost = true;
    cancelAnimationFrame(raf);
    onLost();
  }, { once: true });
  const hasFloat = !!gl.getExtension('EXT_color_buffer_float');

  const main = program(gl, FRAG_MAIN);
  const push = program(gl, FRAG_PUSH);

  // Повноекранний квад: позиція + uv
  gl.bindVertexArray(gl.createVertexArray());
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 0, 0, 1, -1, 1, 0, -1, 1, 0, 1, 1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 16, 0);
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 16, 8);

  const dpr = Math.min(devicePixelRatio || 1, 2);
  let w = 1, h = 1;
  let targets: { tex: WebGLTexture; fbo: WebGLFramebuffer | null }[] = [];

  const makeTarget = () => {
    const tex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    if (hasFloat) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    let fbo: WebGLFramebuffer | null = null;
    if (hasFloat) {
      fbo = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }
    return { tex, fbo };
  };

  const resize = () => {
    w = Math.max(1, Math.round(canvas.clientWidth * dpr));
    h = Math.max(1, Math.round(canvas.clientHeight * dpr));
    canvas.width = w;
    canvas.height = h;
    targets = [makeTarget(), makeTarget()];
  };
  resize();

  const colors = cssColors(canvas);
  const mouse = { x: -999, y: -999, dx: 0, dy: 0, hover: 0 };
  let last = { x: -999, y: -999 };

  trigger.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = (e.clientX - r.left) / r.width;
    mouse.y = 1 - (e.clientY - r.top) / r.height;
  });

  const setUniforms = (prog: ReturnType<typeof program>, time: number, dt: number) => {
    const { u } = prog;
    gl.uniform4fv(u('u_colors'), new Float32Array([...colors, ...new Array(32 - colors.length).fill(0)]));
    gl.uniform1i(u('u_colors_length'), colors.length / 4);
    for (const [k, v] of Object.entries(PARAMS)) gl.uniform1f(u(k), v);
    gl.uniform1f(u('u_time'), time);
    gl.uniform1f(u('u_deltaTime'), dt);
    gl.uniform2f(u('u_resolution'), w, h);
    gl.uniform1f(u('u_pixelRatio'), dpr);
    gl.uniform4f(u('u_mousePosition'), mouse.x, mouse.y, mouse.dx, mouse.dy);
    gl.uniform1f(u('u_mouseHover'), mouse.hover);
    gl.uniform1i(u('u_push_buffer'), 0);
  };

  let raf = 0;
  let prevT = 0;
  const start = performance.now();

  const frame = (now: number) => {
    const time = (now - start) / 1000;
    const dt = prevT ? Math.min((now - prevT) / 1000, 0.1) : 1 / 60;
    prevT = now;

    mouse.dx = last.x > -999 ? mouse.x - last.x : 0;
    mouse.dy = last.y > -999 ? mouse.y - last.y : 0;
    last = { x: mouse.x, y: mouse.y };

    gl.viewport(0, 0, w, h);
    gl.activeTexture(gl.TEXTURE0);

    // 1. Push buffer: читаємо A, пишемо в B
    if (hasFloat) {
      gl.useProgram(push.p);
      setUniforms(push, time, dt);
      gl.bindTexture(gl.TEXTURE_2D, targets[0].tex);
      gl.bindFramebuffer(gl.FRAMEBUFFER, targets[1].fbo);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      targets.reverse();
    }

    // 2. Основний прохід на екран
    gl.useProgram(main.p);
    setUniforms(main, time, dt);
    gl.bindTexture(gl.TEXTURE_2D, targets[0].tex);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    raf = requestAnimationFrame(frame);
  };

  // Рендеримо лише під час hover (+ час на згасання)
  let stopTimer = 0;
  const startRender = () => {
    if (lost) return;
    clearTimeout(stopTimer);
    // Кнопка могла бути прихована (кукі-банер, форма) — підганяємо полотно під реальний розмір
    if (Math.round(canvas.clientWidth * dpr) !== w || Math.round(canvas.clientHeight * dpr) !== h) resize();
    mouse.hover = 1;
    if (!raf) { prevT = 0; raf = requestAnimationFrame(frame); }
  };
  // Hover і натискання (клік / тап)
  trigger.addEventListener('pointerenter', startRender);
  trigger.addEventListener('pointerdown', startRender);
  trigger.addEventListener('pointerleave', () => {
    mouse.hover = 0;
    last = { x: -999, y: -999 };
    stopTimer = window.setTimeout(() => { cancelAnimationFrame(raf); raf = 0; }, 400);
  });
  return startRender;
}
