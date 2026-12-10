// Шейдер прелоадера «Logo Spectrum» — перенесено з Framer (компонент Shader, Preloader 2).
// Золоті сканлайни по рельєфу логотипу; рельєф (heightmap) рахуємо з альфи PNG:
// r — глибина від краю (0..1), b — маска форми.

const VERT = `#version 300 es
in vec2 a_position;
in vec2 a_texCoord;
out vec2 v_uv;
void main() {
  v_uv = a_texCoord;
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

const HEAD = `#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 fragColor;
uniform sampler2D u_image_heightmap;
uniform vec2 u_resolution;
uniform float u_time;
uniform vec4 u_colorBack;
uniform vec4 u_baseColor;
uniform float u_ambient, u_angle, u_bend, u_contour, u_deflection, u_density, u_dispersion, u_distort,
  u_distortSpeed, u_edge, u_exposure, u_glow, u_grain, u_lineFade, u_noiseAmount, u_noiseScale,
  u_offset, u_saturation, u_speed, u_sweepSpeed, u_viscosity;
`;

const FRAG = HEAD + `
const float DEG2RAD = 0.01745329;
const float TWO_PI = 6.28318530718;

float blurDepth3x3(vec2 uv, vec2 dudx, vec2 dudy, vec2 texel, float radius) {
    vec2 r = radius * texel;
    float sum = 4.0 * textureGrad(u_image_heightmap, uv, dudx, dudy).r;
    sum += 2.0 * textureGrad(u_image_heightmap, uv + vec2(0.0, -r.y), dudx, dudy).r;
    sum += 2.0 * textureGrad(u_image_heightmap, uv + vec2(0.0,  r.y), dudx, dudy).r;
    sum += 2.0 * textureGrad(u_image_heightmap, uv + vec2(-r.x, 0.0), dudx, dudy).r;
    sum += 2.0 * textureGrad(u_image_heightmap, uv + vec2( r.x, 0.0), dudx, dudy).r;
    sum += textureGrad(u_image_heightmap, uv + vec2(-r.x, -r.y), dudx, dudy).r;
    sum += textureGrad(u_image_heightmap, uv + vec2( r.x, -r.y), dudx, dudy).r;
    sum += textureGrad(u_image_heightmap, uv + vec2(-r.x,  r.y), dudx, dudy).r;
    sum += textureGrad(u_image_heightmap, uv + vec2( r.x,  r.y), dudx, dudy).r;
    return sum / 16.0;
}

vec2 heightGrad(vec2 uv, vec2 dudx, vec2 dudy, vec2 texel, float blurRadius) {
    float eps = 12.0;
    float dR = blurDepth3x3(uv + vec2(eps * texel.x, 0.0), dudx, dudy, texel, blurRadius);
    float dL = blurDepth3x3(uv - vec2(eps * texel.x, 0.0), dudx, dudy, texel, blurRadius);
    float dU = blurDepth3x3(uv + vec2(0.0, eps * texel.y), dudx, dudy, texel, blurRadius);
    float dD = blurDepth3x3(uv - vec2(0.0, eps * texel.y), dudx, dudy, texel, blurRadius);
    return vec2(dR - dL, dU - dD) / (2.0 * eps * texel);
}

float hash21(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

// --- cyclic noise -----------------------------------------------
mat3 getOrthogonalBasis(vec3 z) {
    z = normalize(z);
    vec3 up = abs(z.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(0.0, 0.0, 1.0);
    vec3 x = normalize(cross(up, z));
    return mat3(x, cross(z, x), z);
}

vec3 cyclicNoise(vec3 p, float pump) {
    vec4 sum = vec4(0.0);
    mat3 basis = getOrthogonalBasis(vec3(-1.0, 2.0, -3.0));
    for (int i = 0; i < 5; i++) {
        p *= basis;
        p += sin(p.yzx);
        sum += vec4(cross(cos(p), sin(p.zxy)), 1.0);
        sum *= pump;
        p *= 2.0;
    }
    return sum.xyz / sum.w;
}

void main() {
    // === HEIGHTMAP UV (aspect-corrected) ===
    vec2 uv = vec2(v_uv.x, 1.0 - v_uv.y);
    vec2 texSize = vec2(textureSize(u_image_heightmap, 0));
    float imgAspect = texSize.x / texSize.y;
    float canvasAspect = u_resolution.x / u_resolution.y;

    if (canvasAspect > imgAspect) {
        uv.x = (uv.x - 0.5) * (canvasAspect / imgAspect) + 0.5;
    } else {
        uv.y = (uv.y - 0.5) * (imgAspect / canvasAspect) + 0.5;
    }

    // Logo-space scan coordinate (locked to the logo, not the canvas).
    // x is scaled by the logo's aspect so the scan direction is geometrically
    // correct, and y is flipped to match the previous screenY orientation.
    vec2 scanUV = vec2(uv.x * imgAspect, 1.0 - uv.y);

    vec2 dudx = dFdx(uv);
    vec2 dudy = dFdy(uv);

    vec4 hm = textureGrad(u_image_heightmap, uv, dudx, dudy);
    float fw_b = 0.5 * fwidth(hm.b);
    float hardMask = smoothstep(0.5 - fw_b, 0.5 + fw_b, hm.b);
    float opacity = hardMask * (1.0 - hm.g);

    float edgeDist = canvasAspect > imgAspect
        ? min(uv.x, 1.0 - uv.x)
        : min(uv.y, 1.0 - uv.y);
    opacity *= smoothstep(0.0, fwidth(edgeDist), edgeDist);

    if (opacity < 0.001) {
        fragColor = vec4(u_colorBack.rgb * u_colorBack.a, u_colorBack.a);
        return;
    }

    vec2 texel = 1.0 / texSize;
    float depth = max(blurDepth3x3(uv, dudx, dudy, texel, 6.0), 0.001);

    vec2 hGrad = heightGrad(uv, dudx, dudy, texel, 12.0);
    float gradMag = length(hGrad);
    vec2 gradDir = gradMag > 0.001 ? hGrad : vec2(0.0);
    vec2 contourDir = vec2(-gradDir.y, gradDir.x);

    float edgeProximity = 1.0 - smoothstep(0.0, u_edge, depth);

    float t = u_time * u_speed * 10.0;

    float angleRad = (u_angle + u_time * u_sweepSpeed * u_speed * 60.0) * DEG2RAD;
    vec2 scanDir = vec2(cos(angleRad), sin(angleRad));
    float scanBase = dot(scanUV, scanDir);

    float deflection = (depth - 0.5) * u_deflection * 0.06;

    float outerSoft = smoothstep(0.0, mix(0.001, 0.5, 2.), depth);

    float bevelEnv = smoothstep(0.0, 0.55, edgeProximity);
    bevelEnv      *= bevelEnv;
    bevelEnv      *= outerSoft; 
    float bevelOffset = dot(contourDir, scanDir) * bevelEnv * u_bend * 0.07 * 0.5
                     -  dot(gradDir,    scanDir) * bevelEnv * u_bend * 0.025 * 0.5;

    float lineY = scanBase + deflection + bevelOffset + u_offset;

    float viscN        = clamp(u_viscosity / 3.0, 0.0, 1.0);
    float lineWidthExp = mix(20.0, 1.0, viscN);
    float bloomWeight  = mix(0.15, 0.7, viscN);
    float softExp      = mix(2.4, 1.1, viscN);
    float densityPhase = u_density * 180.0;

    // ---- SDF-based scan lines with cyclic-noise displacement -----------
    float phase = (lineY - t * 0.025) * densityPhase - 1.5707963;

    // Noise coordinate also lives in logo-space so distortion is locked to logo.
    vec3 np = vec3(scanUV * u_noiseScale, u_time * 0.15 * u_distortSpeed);

    // Clean SDF → glow.
    float sdClean = phase - TWO_PI * floor(phase / TWO_PI + 0.5);
    float peakClean = 0.5 + 0.5 * cos(sdClean);

    // Distort gating — when the boolean is off, both noise and dispersion zero out.
    float noiseAmt   = u_distort > 0.5 ? u_noiseAmount : 0.0;
    float dispAmpVal = u_distort > 0.5 ? u_dispersion  : 0.0;

    // Line core with optional ephemeral dispersion trail.
    float peakNoisy = 0.0;
    float peakNoisyWeight = 0.0;
    int SAMPLES = dispAmpVal > 0.001 ? 5 : 1;
    float dispAmp = dispAmpVal;

    for (int i = 0; i < 5; i++) {
        if (i >= SAMPLES) break;

        // ephemeral ramp: 0 at head, ~1 at tail
        float eph = SAMPLES > 1 ? float(i) / float(SAMPLES - 1) : 0.0;
        float sqEph = eph * eph;

        // Slightly time-offset slice per sample — creates the drip/trail.
        vec3 npS = np + vec3(0.0, 0.0, -sqEph * dispAmp * 0.8);

        vec3 n3 = cyclicNoise(npS, 1.5);
        // Project noise onto scan direction so it wiggles lines sideways.
        float n = dot(n3.xy, scanDir);

        float amp = 1.0 + dispAmp * sqEph * 0.6;
        float sdNoisy = sdClean + n * noiseAmt * amp * TWO_PI * 0.5;

        float w = mix(1.0, 1.0 - sqEph * 0.5, dispAmp);
        peakNoisy += (0.5 + 0.5 * cos(sdNoisy)) * w;
        peakNoisyWeight += w;
    }
    peakNoisy /= max(peakNoisyWeight, 0.001);

    float fadeRamp = smoothstep(0.0, 0.4, depth);
    float lineFade = mix(1.0, fadeRamp, clamp(u_lineFade, 0.0, 1.0));

    float line     = pow(peakNoisy, lineWidthExp) * lineFade;
    float lineSoft = pow(peakNoisy, softExp) * lineFade;
    float lineGlow = pow(peakNoisy, 0.45) * lineFade;

    float coarseMod = mix(0.9, 1.1, 0.5 + 0.5 * sin(lineY * densityPhase * 0.08 + t * 0.4));

    float contourHeat = (1.0 - smoothstep(0.0, 0.25, depth)) * u_contour;

    vec3 tint = u_baseColor.rgb;
    float centerBoost = mix(0.75, 1.1, smoothstep(0.0, 0.35, depth));
    float floorGlow = 0.05 * smoothstep(0.0, 0.4, depth);

    float grain = hash21(v_uv * vec2(1920.0, 1080.0) + floor(t * 12.0));
    float grainMod = 1.0 + (grain - 0.5) * 2.0 * u_grain * 0.25;

    float bodyIntensity = (
        floorGlow
        + (line + lineSoft * bloomWeight + lineGlow * u_glow * 0.35) * u_exposure
        + contourHeat * 1.4
    ) * centerBoost * coarseMod * grainMod;

    vec3 rimHot = vec3(contourHeat * line * u_exposure * 0.9);
    vec3 peakHighlight = vec3(smoothstep(0.7, 1.0, line) * u_glow * u_exposure * 0.6);

    vec3 bodyCol = tint * bodyIntensity + rimHot + peakHighlight;

    float luma = dot(bodyCol, vec3(0.2126, 0.7152, 0.0722));
    bodyCol = mix(vec3(luma), bodyCol, u_saturation);
    bodyCol += tint * u_ambient * depth;

    bodyCol = bodyCol / (1.0 + max(bodyCol - 1.0, 0.0));

    vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
    float bgAlpha = u_colorBack.a;

    vec3 finalCol = bgColor * (1.0 - opacity) + bodyCol * opacity;
    float finalAlpha = bgAlpha + opacity * (1.0 - bgAlpha);

    fragColor = vec4(finalCol, finalAlpha);
}
`;

export type LogoUniforms = Record<string, number>;

// Стани з Framer: Start → Progress → End
export const STATES: Record<'start' | 'progress' | 'end', LogoUniforms> = {
  start: { u_angle: 135, u_bend: 1, u_density: 0.01, u_edge: 0 },
  progress: { u_angle: 135, u_bend: 0, u_density: 0.02, u_edge: 1 },
  end: { u_angle: 45, u_bend: 1, u_density: 0.01, u_edge: 0 },
};

const BASE: LogoUniforms = {
  u_ambient: 0, u_contour: 0, u_deflection: 3, u_dispersion: 0.07, u_distort: 0, u_distortSpeed: 2,
  u_exposure: 1.4, u_glow: 0.7, u_grain: 0, u_lineFade: 0, u_noiseAmount: 1.7, u_noiseScale: 0.1,
  u_offset: 0.21, u_saturation: 1.2, u_speed: 2, u_sweepSpeed: 0, u_viscosity: 2,
};

const SIZE = 512; // розмір heightmap

// Heightmap з альфи: дистанція до краю (chamfer 3-4), нормована
const heightmap = (img: HTMLImageElement) => {
  const c = document.createElement('canvas');
  c.width = c.height = SIZE;
  const ctx = c.getContext('2d')!;
  ctx.drawImage(img, 0, 0, SIZE, SIZE);
  const src = ctx.getImageData(0, 0, SIZE, SIZE).data;
  const n = SIZE * SIZE;
  const d = new Float32Array(n);
  for (let i = 0; i < n; i++) d[i] = src[i * 4 + 3] > 127 ? 1e9 : 0;
  const at = (x: number, y: number) => (x < 0 || y < 0 || x >= SIZE || y >= SIZE ? 0 : d[y * SIZE + x]);
  for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) {
    const i = y * SIZE + x;
    if (d[i]) d[i] = Math.min(d[i], at(x - 1, y) + 3, at(x, y - 1) + 3, at(x - 1, y - 1) + 4, at(x + 1, y - 1) + 4);
  }
  let max = 0;
  for (let y = SIZE - 1; y >= 0; y--) for (let x = SIZE - 1; x >= 0; x--) {
    const i = y * SIZE + x;
    if (d[i]) d[i] = Math.min(d[i], at(x + 1, y) + 3, at(x, y + 1) + 3, at(x + 1, y + 1) + 4, at(x - 1, y + 1) + 4);
    max = Math.max(max, d[i]);
  }
  const out = new Uint8Array(n * 4);
  for (let i = 0; i < n; i++) {
    out[i * 4] = Math.round((d[i] / max) * 255);
    out[i * 4 + 2] = d[i] ? 255 : 0;
    out[i * 4 + 3] = 255;
  }
  return out;
};

export function initLogoShader(canvas: HTMLCanvasElement, img: HTMLImageElement) {
  const gl = canvas.getContext('webgl2', { premultipliedAlpha: true, alpha: true });
  if (!gl) return null;

  const shader = (type: number, code: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, code);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
    return s;
  };
  const p = gl.createProgram()!;
  gl.attachShader(p, shader(gl.VERTEX_SHADER, VERT));
  gl.attachShader(p, shader(gl.FRAGMENT_SHADER, FRAG));
  gl.bindAttribLocation(p, 0, 'a_position');
  gl.bindAttribLocation(p, 1, 'a_texCoord');
  gl.linkProgram(p);
  gl.useProgram(p);

  gl.bindVertexArray(gl.createVertexArray());
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 0, 0, 1, -1, 1, 0, -1, 1, 0, 1, 1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 16, 0);
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 16, 8);

  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, SIZE, SIZE, 0, gl.RGBA, gl.UNSIGNED_BYTE, heightmap(img));
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const loc = (name: string) => gl.getUniformLocation(p, name);
  const color = getComputedStyle(canvas).getPropertyValue('--preloader-color').trim() || '#665d3a';
  const rgb = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16) / 255);
  gl.uniform1i(loc('u_image_heightmap'), 0);
  gl.uniform4f(loc('u_baseColor'), rgb[0], rgb[1], rgb[2], 1);
  gl.uniform4f(loc('u_colorBack'), 0, 0, 0, 0);

  const uniforms: LogoUniforms = { ...BASE, ...STATES.start };
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const start = performance.now();
  let raf = 0;

  const frame = (now: number) => {
    const w = Math.round(canvas.clientWidth * dpr);
    const h = Math.round(canvas.clientHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, w, h);
    gl.uniform2f(loc('u_resolution'), w, h);
    gl.uniform1f(loc('u_time'), (now - start) / 1000);
    for (const [k, v] of Object.entries(uniforms)) gl.uniform1f(loc(k), v);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  // uniforms — живий об'єкт: GSAP анімує його значення між станами
  return { uniforms, stop: () => cancelAnimationFrame(raf) };
}
