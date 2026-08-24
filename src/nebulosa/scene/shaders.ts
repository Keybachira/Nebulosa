export const nebulaVert = /* glsl */ `
  attribute float aSize;
  attribute vec3 aColor;
  varying vec3 vColor;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uSwirl;

  void main() {
    vColor = aColor;
    float t = uTime * uSwirl;
    float c = cos(t);
    float s = sin(t);
    vec3 p = position;
    float wobble = 1.0 + 0.018 * sin(uTime * 0.35 + position.z * 0.4);
    p.xy = mat2(c, -s, s, c) * p.xy * wobble;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = aSize * (uPixelRatio * 210.0 / max(1.0, -mv.z));
    gl_Position = projectionMatrix * mv;
  }
`;

export const nebulaFrag = /* glsl */ `
  precision mediump float;
  varying vec3 vColor;
  uniform float uOpacity;

  void main() {
    vec2 c = gl_PointCoord - vec2(0.5);
    float d = length(c);
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, 0.0, d);
    alpha *= alpha * uOpacity;
    gl_FragColor = vec4(vColor, alpha);
  }
`;

export const starVert = /* glsl */ `
  attribute float aSize;
  attribute vec3 aColor;
  varying vec3 vColor;
  uniform float uPixelRatio;
  void main() {
    vColor = aColor;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * (uPixelRatio * 90.0 / max(1.0, -mv.z));
    gl_Position = projectionMatrix * mv;
  }
`;

export const starFrag = /* glsl */ `
  precision mediump float;
  varying vec3 vColor;
  void main() {
    vec2 c = gl_PointCoord - vec2(0.5);
    float d = length(c);
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, 0.12, d);
    gl_FragColor = vec4(vColor, alpha);
  }
`;
