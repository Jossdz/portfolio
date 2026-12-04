// __PRECISION__ is replaced at runtime: mediump on mobile, highp where supported
__PRECISION__
uniform vec2 uRes; uniform float uTime; uniform vec2 uMouse;
uniform float uScale; uniform float uDot; uniform float uPull; uniform float uGrain; uniform float uOct;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
const mat2 R = mat2(0.8, 0.6, -0.6, 0.8);
float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++){ if (float(i) >= uOct) break; v += a * noise(p); p = R * p * 2.02 + vec2(1.7, 9.2); a *= 0.5; } return v; }

const vec3 BG   = vec3(0.388, 0.506, 0.765); // #6381c3 mid blue
const vec3 MAIN = vec3(0.149, 0.282, 0.659); // #2648a8 deep blue
const vec3 SEC  = vec3(0.573, 0.647, 0.792); // #92a5ca soft blue-grey
const vec3 HI   = vec3(0.957, 0.957, 0.961); // #f4f4f5 off-white

// flowing field sampled at a point (uv in 0..1): returns blended colour in rgb, blob density in a
vec4 field(vec2 uv){
  float asp = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * asp, uv.y) * uScale;
  vec2 m = vec2(uMouse.x * asp, uMouse.y) * uScale;
  float t = uTime;
  // domain warping: noise feeding into noise
  vec2 q = vec2(fbm(p + vec2(0.0, t * 0.6)), fbm(p + vec2(5.2, 1.3) - t * 0.4));
  vec2 dm = p - m; float md = exp(-dot(dm, dm) * 0.9);
  vec2 r = vec2(fbm(p + 3.5 * q + vec2(1.7, 9.2) + t * 0.35), fbm(p + 3.5 * q + vec2(8.3, 2.8) - t * 0.3));
  vec2 w = p + 3.0 * r + dm * md * 0.35 * uPull;
  float h = fbm(w);
  // flat colour: main ↔ secondary by noise, a touch of highlight where the warp is strongest
  vec3 col = mix(MAIN, SEC, smoothstep(0.45, 0.85, q.x + 0.25 * (h - 0.5)) * 0.85); // leans to #2648a8 so dots read against #6381c3
  col = mix(col, HI, smoothstep(0.62, 0.85, h) * 0.3);
  // soft blob mask: the warped field, gathered toward the eased cursor
  vec2 gd = (uv - uMouse) * vec2(asp, 1.0);
  float pull = exp(-dot(gd, gd) * 6.0) * uPull;
  float blob = clamp(smoothstep(0.38, 0.72, h) * 0.9 + pull, 0.0, 1.0);
  return vec4(col, blob);
}

void main(){
  // halftone grid in screen pixels, rotated 45°
  const float C = 0.70710678;
  mat2 rot = mat2(C, -C, C, C);
  mat2 inv = mat2(C, C, -C, C);
  vec2 rp = rot * gl_FragCoord.xy;
  vec2 cell = floor(rp / uDot);
  vec2 local = fract(rp / uDot) - 0.5;            // position inside the cell, -0.5..0.5
  vec2 centre = inv * ((cell + 0.5) * uDot);       // cell centre back in screen pixels
  vec4 f = field(clamp(centre / uRes, 0.0, 1.0));  // one sample per dot
  float radius = 0.62 * sqrt(f.a);
  float dotMask = 1.0 - smoothstep(radius - 0.06, radius + 0.06, length(local));
  vec3 col = mix(BG, f.rgb, dotMask);
  col += (hash(gl_FragCoord.xy + fract(uTime * 13.0) * 100.0) - 0.5) * uGrain;
  gl_FragColor = vec4(col, 1.0);
}
