"use client";

import { useEffect, useRef } from "react";

const VS_MESH = `
attribute vec3 aPosition;
attribute vec3 aNormal;
uniform mat4 uProjection;
uniform mat4 uModelView;
uniform mat3 uNormalMatrix;
varying vec3 vNormal;
varying vec3 vViewPos;
varying vec3 vLocalPos;

void main() {
  vec4 mvPos = uModelView * vec4(aPosition, 1.0);
  vViewPos = mvPos.xyz;
  vNormal = normalize(uNormalMatrix * aNormal);
  vLocalPos = aPosition;
  gl_Position = uProjection * mvPos;
}
`;

const FS_MESH = `
precision mediump float;
varying vec3 vNormal;
varying vec3 vViewPos;
varying vec3 vLocalPos;

uniform vec3 uBaseColor;
uniform vec3 uRimColor;
uniform float uSpecPower;
uniform float uOpacity;
uniform float uFresnelOpacity;
uniform float uEmissive;
uniform float uTime;

void main() {
  vec3 N = normalize(vNormal);
  vec3 V = normalize(-vViewPos);
  float ndotv = clamp(dot(N, V), 0.0, 1.0);
  float fresnel = pow(max(1.0 - ndotv, 0.0001), 2.6);

  if (uEmissive > 0.5) {
    float wave = 0.5 + 0.5 * sin(vLocalPos.y * 4.5 + vLocalPos.x * 3.5 - uTime * 1.6);
    vec3 cyan = vec3(0.24, 0.88, 0.98);
    vec3 magenta = vec3(0.95, 0.25, 0.94);
    vec3 violet = vec3(0.58, 0.30, 0.98);
    vec3 core = mix(cyan, magenta, wave);
    core = mix(core, violet, 0.25 * (1.0 - ndotv));
    float intensity = 0.85 + 0.45 * fresnel + 0.2 * ndotv;
    gl_FragColor = vec4(core * intensity, uOpacity);
    return;
  }

  vec3 l1Dir = normalize(vec3(-0.75, 0.65, 0.72));
  vec3 l1Col = vec3(0.28, 0.85, 0.97);

  vec3 l2Dir = normalize(vec3(0.85, 0.45, 0.55));
  vec3 l2Col = vec3(0.56, 0.28, 0.98);

  vec3 l3Dir = normalize(vec3(0.25, -0.82, 0.52));
  vec3 l3Col = vec3(0.92, 0.24, 0.92);

  float d1 = max(dot(N, l1Dir), 0.0);
  float d2 = max(dot(N, l2Dir), 0.0);
  float d3 = max(dot(N, l3Dir), 0.0);

  vec3 h1 = normalize(l1Dir + V);
  vec3 h2 = normalize(l2Dir + V);
  vec3 h3 = normalize(l3Dir + V);

  float s1 = pow(max(dot(N, h1), 0.0001), uSpecPower);
  float s2 = pow(max(dot(N, h2), 0.0001), uSpecPower * 0.85);
  float s3 = pow(max(dot(N, h3), 0.0001), uSpecPower * 0.75);

  vec3 color = uBaseColor;
  color += l1Col * d1 * 0.28 + l2Col * d2 * 0.34 + l3Col * d3 * 0.24;
  color += l1Col * s1 * 0.95 + l2Col * s2 * 0.85 + l3Col * s3 * 0.65;

  vec3 rimTint = mix(uRimColor, l3Col, 0.35 * max(-N.y, 0.0));
  color += rimTint * fresnel * 1.15;

  float alpha = clamp(uOpacity + fresnel * uFresnelOpacity, 0.0, 1.0);
  gl_FragColor = vec4(color, alpha);
}
`;

const VS_LINE = `
attribute vec3 aPosition;
uniform mat4 uProjection;
uniform mat4 uModelView;

void main() {
  gl_Position = uProjection * uModelView * vec4(aPosition, 1.0);
}
`;

const FS_LINE = `
precision mediump float;
uniform vec3 uColor;
uniform float uOpacity;

void main() {
  gl_FragColor = vec4(uColor, uOpacity);
}
`;

const VS_PARTICLE = `
attribute vec3 aPosition;
attribute vec3 aColor;
attribute float aSize;
uniform mat4 uProjection;
uniform mat4 uModelView;
uniform float uPixelRatio;
varying vec3 vColor;

void main() {
  vec4 mvPos = uModelView * vec4(aPosition, 1.0);
  vColor = aColor;
  gl_Position = uProjection * mvPos;
  gl_PointSize = clamp((aSize * uPixelRatio * 24.0) / max(-mvPos.z, 1.0), 1.5, 14.0);
}
`;

const FS_PARTICLE = `
precision mediump float;
varying vec3 vColor;
uniform float uOpacity;

void main() {
  vec2 cxy = 2.0 * gl_PointCoord - 1.0;
  float r = dot(cxy, cxy);
  if (r > 1.0) discard;
  float alpha = pow(1.0 - r, 2.0) * uOpacity;
  gl_FragColor = vec4(vColor, alpha);
}
`;

function mat4Perspective(fovRad, aspect, near, far) {
  const f = 1.0 / Math.tan(fovRad / 2);
  const nf = 1 / (near - far);
  return new Float32Array([
    f / aspect, 0, 0, 0,
    0, f, 0, 0,
    0, 0, (far + near) * nf, -1,
    0, 0, 2 * far * near * nf, 0,
  ]);
}

function mat4Identity() {
  return new Float32Array([
    1, 0, 0, 0,
    0, 1, 0, 0,
    0, 0, 1, 0,
    0, 0, 0, 1,
  ]);
}

function mat4Multiply(a, b) {
  const out = new Float32Array(16);
  for (let col = 0; col < 4; col += 1) {
    const b0 = b[col * 4];
    const b1 = b[col * 4 + 1];
    const b2 = b[col * 4 + 2];
    const b3 = b[col * 4 + 3];
    out[col * 4] = a[0] * b0 + a[4] * b1 + a[8] * b2 + a[12] * b3;
    out[col * 4 + 1] = a[1] * b0 + a[5] * b1 + a[9] * b2 + a[13] * b3;
    out[col * 4 + 2] = a[2] * b0 + a[6] * b1 + a[10] * b2 + a[14] * b3;
    out[col * 4 + 3] = a[3] * b0 + a[7] * b1 + a[11] * b2 + a[15] * b3;
  }
  return out;
}

function mat4Compose(tx, ty, tz, rx, ry, rz, sx, sy, sz) {
  const cx = Math.cos(rx);
  const sxr = Math.sin(rx);
  const cy = Math.cos(ry);
  const syr = Math.sin(ry);
  const cz = Math.cos(rz);
  const szr = Math.sin(rz);

  const m00 = cy * cz;
  const m01 = cy * szr;
  const m02 = -syr;

  const m10 = sxr * syr * cz - cx * szr;
  const m11 = sxr * syr * szr + cx * cz;
  const m12 = sxr * cy;

  const m20 = cx * syr * cz + sxr * szr;
  const m21 = cx * syr * szr - sxr * cz;
  const m22 = cx * cy;

  return new Float32Array([
    m00 * sx, m01 * sx, m02 * sx, 0,
    m10 * sy, m11 * sy, m12 * sy, 0,
    m20 * sz, m21 * sz, m22 * sz, 0,
    tx, ty, tz, 1,
  ]);
}

function mat3NormalFromMat4(m) {
  const a00 = m[0], a01 = m[1], a02 = m[2];
  const a10 = m[4], a11 = m[5], a12 = m[6];
  const a20 = m[8], a21 = m[9], a22 = m[10];

  const b01 = a22 * a11 - a12 * a21;
  const b11 = -a22 * a10 + a12 * a20;
  const b21 = a21 * a10 - a11 * a20;

  let det = a00 * b01 + a01 * b11 + a02 * b21;
  if (Math.abs(det) < 1e-6) {
    return new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1]);
  }
  det = 1.0 / det;

  return new Float32Array([
    b01 * det,
    (-a22 * a01 + a02 * a21) * det,
    (a12 * a01 - a02 * a11) * det,
    b11 * det,
    (a22 * a00 - a02 * a20) * det,
    (-a12 * a00 + a02 * a10) * det,
    b21 * det,
    (-a21 * a00 + a01 * a20) * det,
    (a11 * a00 - a01 * a10) * det,
  ]);
}

function normalizeVec(v) {
  const len = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / len, v[1] / len, v[2] / len];
}

function computeFaceNormal(a, b, c) {
  const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
  const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
  return normalizeVec([
    uy * vz - uz * vy,
    uz * vx - ux * vz,
    ux * vy - uy * vx,
  ]);
}

function buildIcosphere(subdivisions, radius, smoothNormals) {
  const t = (1 + Math.sqrt(5)) / 2;
  let verts = [
    [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
    [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
    [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
  ].map(normalizeVec);

  let faces = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
  ];

  const midpointCache = new Map();
  function getMidpoint(i1, i2) {
    const key = i1 < i2 ? `${i1}_${i2}` : `${i2}_${i1}`;
    if (midpointCache.has(key)) {
      return midpointCache.get(key);
    }
    const p1 = verts[i1];
    const p2 = verts[i2];
    const mid = normalizeVec([(p1[0] + p2[0]) * 0.5, (p1[1] + p2[1]) * 0.5, (p1[2] + p2[2]) * 0.5]);
    const idx = verts.length;
    verts.push(mid);
    midpointCache.set(key, idx);
    return idx;
  }

  for (let s = 0; s < subdivisions; s += 1) {
    const nextFaces = [];
    for (let i = 0; i < faces.length; i += 1) {
      const [a, b, c] = faces[i];
      const ab = getMidpoint(a, b);
      const bc = getMidpoint(b, c);
      const ca = getMidpoint(c, a);
      nextFaces.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]);
    }
    faces = nextFaces;
  }

  const positions = [];
  const normals = [];
  const edgeSet = new Set();
  const edges = [];

  function addEdge(i1, i2) {
    const key = i1 < i2 ? `${i1}_${i2}` : `${i2}_${i1}`;
    if (!edgeSet.has(key)) {
      edgeSet.add(key);
      const p1 = verts[i1];
      const p2 = verts[i2];
      edges.push(
        p1[0] * radius, p1[1] * radius, p1[2] * radius,
        p2[0] * radius, p2[1] * radius, p2[2] * radius
      );
    }
  }

  for (let i = 0; i < faces.length; i += 1) {
    const [ia, ib, ic] = faces[i];
    const pa = verts[ia];
    const pb = verts[ib];
    const pc = verts[ic];
    addEdge(ia, ib);
    addEdge(ib, ic);
    addEdge(ic, ia);

    const fn = computeFaceNormal(pa, pb, pc);
    const na = smoothNormals ? pa : fn;
    const nb = smoothNormals ? pb : fn;
    const nc = smoothNormals ? pc : fn;

    positions.push(
      pa[0] * radius, pa[1] * radius, pa[2] * radius,
      pb[0] * radius, pb[1] * radius, pb[2] * radius,
      pc[0] * radius, pc[1] * radius, pc[2] * radius
    );
    normals.push(
      na[0], na[1], na[2],
      nb[0], nb[1], nb[2],
      nc[0], nc[1], nc[2]
    );
  }

  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    edges: new Float32Array(edges),
    vertexCount: positions.length / 3,
    edgeVertexCount: edges.length / 3,
  };
}

function buildBoxGeometry(size) {
  const h = size * 0.5;
  const corners = [
    [-h, -h, h], [h, -h, h], [h, h, h], [-h, h, h],
    [-h, -h, -h], [h, -h, -h], [h, h, -h], [-h, h, -h],
  ];
  const quads = [
    [0, 1, 2, 3, [0, 0, 1]],
    [5, 4, 7, 6, [0, 0, -1]],
    [4, 0, 3, 7, [-1, 0, 0]],
    [1, 5, 6, 2, [1, 0, 0]],
    [3, 2, 6, 7, [0, 1, 0]],
    [4, 5, 1, 0, [0, -1, 0]],
  ];

  const positions = [];
  const normals = [];
  for (let i = 0; i < quads.length; i += 1) {
    const [a, b, c, d, n] = quads[i];
    const tris = [[a, b, c], [a, c, d]];
    for (let t = 0; t < tris.length; t += 1) {
      const [i0, i1, i2] = tris[t];
      positions.push(...corners[i0], ...corners[i1], ...corners[i2]);
      normals.push(...n, ...n, ...n);
    }
  }

  const edgePairs = [
    [0, 1], [1, 2], [2, 3], [3, 0],
    [4, 5], [5, 6], [6, 7], [7, 4],
    [0, 4], [1, 5], [2, 6], [3, 7],
  ];
  const edges = [];
  for (let i = 0; i < edgePairs.length; i += 1) {
    const [e0, e1] = edgePairs[i];
    edges.push(...corners[e0], ...corners[e1]);
  }

  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    edges: new Float32Array(edges),
    vertexCount: positions.length / 3,
    edgeVertexCount: edges.length / 3,
  };
}

function buildCrystalGeometry(rx, ry, rz) {
  const top = [0, ry, 0];
  const bottom = [0, -ry * 0.85, 0];
  const ring = [
    [rx, 0.12 * ry, 0],
    [0.2 * rx, 0.05 * ry, rz],
    [-rx * 0.85, -0.08 * ry, 0.25 * rz],
    [-0.15 * rx, 0.14 * ry, -rz],
  ];

  const tris = [];
  for (let i = 0; i < ring.length; i += 1) {
    const next = (i + 1) % ring.length;
    tris.push([top, ring[i], ring[next]]);
    tris.push([bottom, ring[next], ring[i]]);
  }

  const positions = [];
  const normals = [];
  const edges = [];
  for (let i = 0; i < tris.length; i += 1) {
    const [p0, p1, p2] = tris[i];
    const fn = computeFaceNormal(p0, p1, p2);
    positions.push(...p0, ...p1, ...p2);
    normals.push(...fn, ...fn, ...fn);
    edges.push(...p0, ...p1, ...p1, ...p2, ...p2, ...p0);
  }

  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    edges: new Float32Array(edges),
    vertexCount: positions.length / 3,
    edgeVertexCount: edges.length / 3,
  };
}

function buildRingLines(radius, segments) {
  const edges = [];
  for (let i = 0; i < segments; i += 1) {
    const a0 = (i / segments) * Math.PI * 2;
    const a1 = ((i + 1) / segments) * Math.PI * 2;
    edges.push(
      Math.cos(a0) * radius, 0, Math.sin(a0) * radius,
      Math.cos(a1) * radius, 0, Math.sin(a1) * radius
    );
  }
  return {
    edges: new Float32Array(edges),
    edgeVertexCount: edges.length / 3,
  };
}

function buildHexCoreLines(radius) {
  const edges = [];
  const rings = [0.65, 0.85, 1.05];
  for (let r = 0; r < rings.length; r += 1) {
    const rad = radius * rings[r];
    const zOff = (r - 1) * 0.14;
    for (let i = 0; i < 6; i += 1) {
      const a0 = (i / 6) * Math.PI * 2;
      const a1 = ((i + 1) / 6) * Math.PI * 2;
      edges.push(
        Math.cos(a0) * rad, Math.sin(a0) * rad, zOff,
        Math.cos(a1) * rad, Math.sin(a1) * rad, zOff
      );
      if (r < rings.length - 1) {
        const nextRad = radius * rings[r + 1];
        const nextZ = r * 0.14;
        edges.push(
          Math.cos(a0) * rad, Math.sin(a0) * rad, zOff,
          Math.cos(a0) * nextRad, Math.sin(a0) * nextRad, nextZ
        );
      }
    }
  }
  return {
    edges: new Float32Array(edges),
    edgeVertexCount: edges.length / 3,
  };
}

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) {
    return null;
  }
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(gl, vsSource, fsSource) {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSource);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSource);
  if (!vs || !fs) {
    return null;
  }
  const program = gl.createProgram();
  if (!program) {
    return null;
  }
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

function acquireWebGLContext(canvas) {
  const names = ["webgl2", "webgl", "experimental-webgl"];
  const configs = [
    { alpha: true, antialias: true, powerPreference: "high-performance" },
    { alpha: true, antialias: false },
    { alpha: true },
  ];

  for (let i = 0; i < names.length; i += 1) {
    for (let j = 0; j < configs.length; j += 1) {
      try {
        const ctx = canvas.getContext(names[i], configs[j]);
        if (ctx) {
          return ctx;
        }
      } catch {
        // Try the next WebGL context/attribute fallback
      }
    }
  }
  return null;
}

const FLOATERS = [
  { kind: "box", x: -1.48, y: 1.24, z: -0.45, scale: 0.32, rx: 0.4, ry: 0.7, rz: 0.2, sx: 0.28, sy: 0.34, amp: 0.13, phase: 0.2, edge: [0.3, 0.85, 0.97] },
  { kind: "crystal", x: 1.46, y: 1.12, z: -0.5, scale: 0.44, rx: 0.3, ry: 0.2, rz: -0.4, sx: -0.22, sy: 0.42, amp: 0.16, phase: 1.4, edge: [0.92, 0.28, 0.94] },
  { kind: "box", x: 1.54, y: -0.92, z: 0.35, scale: 0.28, rx: 0.8, ry: 0.5, rz: 0.1, sx: 0.35, sy: -0.28, amp: 0.12, phase: 2.3, edge: [0.58, 0.32, 0.98] },
  { kind: "crystal", x: -1.42, y: -1.04, z: 0.42, scale: 0.38, rx: -0.4, ry: 0.9, rz: 0.3, sx: 0.25, sy: 0.32, amp: 0.15, phase: 3.1, edge: [0.28, 0.86, 0.97] },
  { kind: "octa", x: 0.88, y: 1.52, z: -0.75, scale: 0.24, rx: 0.5, ry: 0.2, rz: 0.6, sx: 0.4, sy: 0.5, amp: 0.14, phase: 4.0, edge: [0.65, 0.42, 0.98] },
  { kind: "box", x: -0.88, y: -1.42, z: -0.35, scale: 0.22, rx: 0.2, ry: 1.1, rz: 0.5, sx: -0.3, sy: 0.36, amp: 0.11, phase: 5.1, edge: [0.92, 0.28, 0.94] },
  { kind: "octa", x: 1.24, y: -1.36, z: -0.85, scale: 0.26, rx: 0.7, ry: 0.4, rz: 0.2, sx: 0.24, sy: -0.38, amp: 0.13, phase: 0.9, edge: [0.28, 0.86, 0.97] },
  { kind: "crystal", x: -1.58, y: 0.16, z: -0.95, scale: 0.34, rx: 0.2, ry: -0.4, rz: 0.5, sx: 0.18, sy: 0.28, amp: 0.12, phase: 2.8, edge: [0.58, 0.32, 0.98] },
];

export default function Hero3DCanvas() {
  const wrapperRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper) {
      return;
    }

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let isVisible = true;
    let frameId = 0;
    let pointerTargetX = 0;
    let pointerTargetY = 0;
    let pointerX = 0;
    let pointerY = 0;

    function handlePointerMove(event) {
      if (reducedMotionQuery.matches) {
        return;
      }
      const rect = wrapper.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) {
        return;
      }
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      pointerTargetX = Math.max(-1, Math.min(1, nx));
      pointerTargetY = Math.max(-1, Math.min(1, ny));
    }

    function handlePointerLeave() {
      pointerTargetX = 0;
      pointerTargetY = 0;
    }

    const gl = acquireWebGLContext(canvas);

    if (gl) {
      const meshProgram = createProgram(gl, VS_MESH, FS_MESH);
      const lineProgram = createProgram(gl, VS_LINE, FS_LINE);
      const particleProgram = createProgram(gl, VS_PARTICLE, FS_PARTICLE);

      if (meshProgram && lineProgram && particleProgram) {
        const sphereGeo = buildIcosphere(3, 1.0, true);
        const cageGeo = buildIcosphere(1, 1.24, false);
        const coreGeo = buildIcosphere(0, 0.38, false);
        const hexCoreGeo = buildHexCoreLines(0.56);
        const boxGeo = buildBoxGeometry(1.0);
        const crystalGeo = buildCrystalGeometry(0.42, 1.0, 0.36);
        const octaGeo = buildIcosphere(0, 0.6, false);
        const ringGeo = buildRingLines(1.56, 84);
        const outerRingGeo = buildRingLines(1.88, 96);

        function uploadMesh(geo) {
          const posBuf = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
          gl.bufferData(gl.ARRAY_BUFFER, geo.positions, gl.STATIC_DRAW);

          const normBuf = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, normBuf);
          gl.bufferData(gl.ARRAY_BUFFER, geo.normals, gl.STATIC_DRAW);

          let edgeBuf = null;
          if (geo.edges) {
            edgeBuf = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, edgeBuf);
            gl.bufferData(gl.ARRAY_BUFFER, geo.edges, gl.STATIC_DRAW);
          }

          return {
            posBuf,
            normBuf,
            edgeBuf,
            vertexCount: geo.vertexCount,
            edgeVertexCount: geo.edgeVertexCount || 0,
          };
        }

        function uploadLines(geo) {
          const edgeBuf = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, edgeBuf);
          gl.bufferData(gl.ARRAY_BUFFER, geo.edges, gl.STATIC_DRAW);
          return {
            edgeBuf,
            edgeVertexCount: geo.edgeVertexCount,
          };
        }

        const gpuSphere = uploadMesh(sphereGeo);
        const gpuCage = uploadLines(cageGeo);
        const gpuCore = uploadMesh(coreGeo);
        const gpuHexCore = uploadLines(hexCoreGeo);
        const gpuBox = uploadMesh(boxGeo);
        const gpuCrystal = uploadMesh(crystalGeo);
        const gpuOcta = uploadMesh(octaGeo);
        const gpuRing = uploadLines(ringGeo);
        const gpuOuterRing = uploadLines(outerRingGeo);

        const particleCount = 110;
        const pPositions = new Float32Array(particleCount * 3);
        const pColors = new Float32Array(particleCount * 3);
        const pSizes = new Float32Array(particleCount);
        const pPalette = [
          [0.3, 0.85, 0.98],
          [0.62, 0.34, 0.98],
          [0.95, 0.28, 0.95],
          [0.78, 0.86, 1.0],
        ];
        for (let i = 0; i < particleCount; i += 1) {
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos(2 * Math.random() - 1);
          const dist = 1.45 + Math.random() * 2.25;
          pPositions[i * 3] = Math.sin(phi) * Math.cos(theta) * dist;
          pPositions[i * 3 + 1] = Math.cos(phi) * dist * 0.85;
          pPositions[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * dist;
          const c = pPalette[i % pPalette.length];
          pColors[i * 3] = c[0];
          pColors[i * 3 + 1] = c[1];
          pColors[i * 3 + 2] = c[2];
          pSizes[i] = 0.6 + Math.random() * 1.45;
        }
        const pPosBuf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, pPosBuf);
        gl.bufferData(gl.ARRAY_BUFFER, pPositions, gl.STATIC_DRAW);
        const pColBuf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, pColBuf);
        gl.bufferData(gl.ARRAY_BUFFER, pColors, gl.STATIC_DRAW);
        const pSizeBuf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, pSizeBuf);
        gl.bufferData(gl.ARRAY_BUFFER, pSizes, gl.STATIC_DRAW);

        const meshLoc = {
          aPosition: gl.getAttribLocation(meshProgram, "aPosition"),
          aNormal: gl.getAttribLocation(meshProgram, "aNormal"),
          uProjection: gl.getUniformLocation(meshProgram, "uProjection"),
          uModelView: gl.getUniformLocation(meshProgram, "uModelView"),
          uNormalMatrix: gl.getUniformLocation(meshProgram, "uNormalMatrix"),
          uBaseColor: gl.getUniformLocation(meshProgram, "uBaseColor"),
          uRimColor: gl.getUniformLocation(meshProgram, "uRimColor"),
          uSpecPower: gl.getUniformLocation(meshProgram, "uSpecPower"),
          uOpacity: gl.getUniformLocation(meshProgram, "uOpacity"),
          uFresnelOpacity: gl.getUniformLocation(meshProgram, "uFresnelOpacity"),
          uEmissive: gl.getUniformLocation(meshProgram, "uEmissive"),
          uTime: gl.getUniformLocation(meshProgram, "uTime"),
        };

        const lineLoc = {
          aPosition: gl.getAttribLocation(lineProgram, "aPosition"),
          uProjection: gl.getUniformLocation(lineProgram, "uProjection"),
          uModelView: gl.getUniformLocation(lineProgram, "uModelView"),
          uColor: gl.getUniformLocation(lineProgram, "uColor"),
          uOpacity: gl.getUniformLocation(lineProgram, "uOpacity"),
        };

        const partLoc = {
          aPosition: gl.getAttribLocation(particleProgram, "aPosition"),
          aColor: gl.getAttribLocation(particleProgram, "aColor"),
          aSize: gl.getAttribLocation(particleProgram, "aSize"),
          uProjection: gl.getUniformLocation(particleProgram, "uProjection"),
          uModelView: gl.getUniformLocation(particleProgram, "uModelView"),
          uPixelRatio: gl.getUniformLocation(particleProgram, "uPixelRatio"),
          uOpacity: gl.getUniformLocation(particleProgram, "uOpacity"),
        };

        let projection = mat4Identity();
        let dpr = 1;
        let width = 1;
        let height = 1;
        let viewportWidth = 1280;
        let halfFovTan = Math.tan((38 * Math.PI) / 360);
        let activeParticles = particleCount;
        let contextLost = false;

        function resizeGL() {
          const rect = wrapper.getBoundingClientRect();
          viewportWidth = window.innerWidth || rect.width || 1280;
          const isCompact = viewportWidth <= 720;
          dpr = Math.min(window.devicePixelRatio || 1, isCompact ? 1.5 : 2);
          width = Math.max(1, Math.floor(rect.width));
          height = Math.max(1, Math.floor(rect.height));
          canvas.width = Math.floor(width * dpr);
          canvas.height = Math.floor(height * dpr);
          canvas.style.width = `${width}px`;
          canvas.style.height = `${height}px`;
          gl.viewport(0, 0, canvas.width, canvas.height);

          const fovDeg = viewportWidth <= 900 ? 40 : 38;
          const fov = (fovDeg * Math.PI) / 180;
          halfFovTan = Math.tan(fov * 0.5);
          activeParticles = isCompact ? Math.min(84, particleCount) : particleCount;
          projection = mat4Perspective(fov, width / height, 0.1, 40.0);
        }

        function drawMeshObject(gpuObj, modelView, opts) {
          gl.useProgram(meshProgram);
          gl.uniformMatrix4fv(meshLoc.uProjection, false, projection);
          gl.uniformMatrix4fv(meshLoc.uModelView, false, modelView);
          gl.uniformMatrix3fv(meshLoc.uNormalMatrix, false, mat3NormalFromMat4(modelView));
          gl.uniform3fv(meshLoc.uBaseColor, opts.baseColor);
          gl.uniform3fv(meshLoc.uRimColor, opts.rimColor);
          gl.uniform1f(meshLoc.uSpecPower, opts.specPower);
          gl.uniform1f(meshLoc.uOpacity, opts.opacity);
          gl.uniform1f(meshLoc.uFresnelOpacity, opts.fresnelOpacity);
          gl.uniform1f(meshLoc.uEmissive, opts.emissive);
          gl.uniform1f(meshLoc.uTime, opts.time);

          gl.bindBuffer(gl.ARRAY_BUFFER, gpuObj.posBuf);
          gl.enableVertexAttribArray(meshLoc.aPosition);
          gl.vertexAttribPointer(meshLoc.aPosition, 3, gl.FLOAT, false, 0, 0);

          gl.bindBuffer(gl.ARRAY_BUFFER, gpuObj.normBuf);
          gl.enableVertexAttribArray(meshLoc.aNormal);
          gl.vertexAttribPointer(meshLoc.aNormal, 3, gl.FLOAT, false, 0, 0);

          gl.drawArrays(gl.TRIANGLES, 0, gpuObj.vertexCount);
          gl.disableVertexAttribArray(meshLoc.aNormal);
        }

        function drawLineObject(gpuObj, modelView, color, opacity) {
          gl.useProgram(lineProgram);
          gl.uniformMatrix4fv(lineLoc.uProjection, false, projection);
          gl.uniformMatrix4fv(lineLoc.uModelView, false, modelView);
          gl.uniform3fv(lineLoc.uColor, color);
          gl.uniform1f(lineLoc.uOpacity, opacity);

          gl.bindBuffer(gl.ARRAY_BUFFER, gpuObj.edgeBuf);
          gl.enableVertexAttribArray(lineLoc.aPosition);
          gl.vertexAttribPointer(lineLoc.aPosition, 3, gl.FLOAT, false, 0, 0);
          gl.drawArrays(gl.LINES, 0, gpuObj.edgeVertexCount);
        }

        function renderScene(nowMs) {
          const t = reducedMotionQuery.matches ? 2.2 : nowMs * 0.001;
          pointerX += (pointerTargetX - pointerX) * 0.06;
          pointerY += (pointerTargetY - pointerY) * 0.06;

          gl.clearColor(0, 0, 0, 0);
          gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
          gl.enable(gl.DEPTH_TEST);
          gl.enable(gl.BLEND);
          gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

          const aspect = width / Math.max(1, height);
          const sceneScale = viewportWidth <= 720 ? 0.96 : 1.04;
          const framingRadius = 2.02 * sceneScale;
          const dVert = framingRadius / halfFovTan;
          const dHoriz = framingRadius / (halfFovTan * aspect);
          const camZ = -Math.max(5.85, dVert, dHoriz);
          const rigMat = mat4Compose(
            0,
            0,
            camZ,
            pointerY * 0.14,
            pointerX * 0.22,
            0,
            sceneScale,
            sceneScale,
            sceneScale
          );

          gl.depthMask(true);

          const floaterMatrices = [];
          for (let i = 0; i < FLOATERS.length; i += 1) {
            const f = FLOATERS[i];
            const yFloat = Math.sin(t * 0.75 + f.phase) * f.amp;
            const localMat = mat4Compose(
              f.x,
              f.y + yFloat,
              f.z,
              f.rx + t * f.sx,
              f.ry + t * f.sy,
              f.rz,
              f.scale,
              f.scale,
              f.scale
            );
            const mv = mat4Multiply(rigMat, localMat);
            floaterMatrices.push({ f, mv });
            const gpuGeo =
              f.kind === "box" ? gpuBox : f.kind === "crystal" ? gpuCrystal : gpuOcta;
            drawMeshObject(gpuGeo, mv, {
              baseColor: [0.04, 0.04, 0.1],
              rimColor: f.edge,
              specPower: 42.0,
              opacity: 0.96,
              fresnelOpacity: 0.04,
              emissive: 0.0,
              time: t,
            });
          }

          const coreMv = mat4Multiply(
            rigMat,
            mat4Compose(0, 0, 0, t * 0.45, -t * 0.62, t * 0.28, 1, 1, 1)
          );
          drawMeshObject(gpuCore, coreMv, {
            baseColor: [0.3, 0.85, 0.98],
            rimColor: [0.95, 0.28, 0.95],
            specPower: 24.0,
            opacity: 0.92,
            fresnelOpacity: 0.08,
            emissive: 1.0,
            time: t,
          });

          const hexMv = mat4Multiply(
            rigMat,
            mat4Compose(0, 0, 0.05, Math.sin(t * 0.35) * 0.25, t * 0.38, -t * 0.22, 1, 1, 1)
          );
          drawLineObject(gpuHexCore, hexMv, [0.32, 0.92, 1.0], 0.9);

          const sphereMv = mat4Multiply(
            rigMat,
            mat4Compose(0, 0, 0, t * 0.08, t * 0.14, 0, 1, 1, 1)
          );
          gl.enable(gl.CULL_FACE);
          gl.cullFace(gl.BACK);
          drawMeshObject(gpuSphere, sphereMv, {
            baseColor: [0.018, 0.014, 0.055],
            rimColor: [0.32, 0.88, 0.98],
            specPower: 84.0,
            opacity: 0.62,
            fresnelOpacity: 0.36,
            emissive: 0.0,
            time: t,
          });
          gl.disable(gl.CULL_FACE);

          gl.depthMask(false);

          for (let i = 0; i < floaterMatrices.length; i += 1) {
            const { f, mv } = floaterMatrices[i];
            const gpuGeo =
              f.kind === "box" ? gpuBox : f.kind === "crystal" ? gpuCrystal : gpuOcta;
            drawLineObject(gpuGeo, mv, f.edge, 0.52);
          }

          const cageMv = mat4Multiply(
            rigMat,
            mat4Compose(0, 0, 0, 0.28 + t * 0.12, -t * 0.18, 0.15 + t * 0.08, 1, 1, 1)
          );
          drawLineObject(gpuCage, cageMv, [0.68, 0.48, 0.98], 0.52);

          const ring1Mv = mat4Multiply(
            rigMat,
            mat4Compose(0, 0, 0, 1.08 + Math.sin(t * 0.4) * 0.08, t * 0.26, 0.45, 1, 1, 1)
          );
          drawLineObject(gpuRing, ring1Mv, [0.3, 0.88, 0.98], 0.68);

          const ring2Mv = mat4Multiply(
            rigMat,
            mat4Compose(0, 0, 0, -0.78, -t * 0.22, -0.58 + Math.cos(t * 0.35) * 0.06, 1, 1, 1)
          );
          drawLineObject(gpuOuterRing, ring2Mv, [0.88, 0.3, 0.96], 0.44);

          gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
          const partMv = mat4Multiply(
            rigMat,
            mat4Compose(0, 0, 0, t * 0.03, t * 0.06, 0, 1, 1, 1)
          );
          gl.useProgram(particleProgram);
          gl.uniformMatrix4fv(partLoc.uProjection, false, projection);
          gl.uniformMatrix4fv(partLoc.uModelView, false, partMv);
          gl.uniform1f(partLoc.uPixelRatio, dpr);
          gl.uniform1f(partLoc.uOpacity, 0.85);

          gl.bindBuffer(gl.ARRAY_BUFFER, pPosBuf);
          gl.enableVertexAttribArray(partLoc.aPosition);
          gl.vertexAttribPointer(partLoc.aPosition, 3, gl.FLOAT, false, 0, 0);

          gl.bindBuffer(gl.ARRAY_BUFFER, pColBuf);
          gl.enableVertexAttribArray(partLoc.aColor);
          gl.vertexAttribPointer(partLoc.aColor, 3, gl.FLOAT, false, 0, 0);

          gl.bindBuffer(gl.ARRAY_BUFFER, pSizeBuf);
          gl.enableVertexAttribArray(partLoc.aSize);
          gl.vertexAttribPointer(partLoc.aSize, 1, gl.FLOAT, false, 0, 0);

          gl.drawArrays(gl.POINTS, 0, activeParticles);
          gl.disableVertexAttribArray(partLoc.aColor);
          gl.disableVertexAttribArray(partLoc.aSize);
          gl.depthMask(true);
        }

        function tick(nowMs) {
          if (contextLost || !isVisible || document.hidden || reducedMotionQuery.matches) {
            frameId = 0;
            return;
          }
          renderScene(nowMs);
          frameId = window.requestAnimationFrame(tick);
        }

        function start() {
          if (contextLost) {
            return;
          }
          if (reducedMotionQuery.matches) {
            renderScene(2200);
            return;
          }
          if (!frameId && isVisible && !document.hidden) {
            frameId = window.requestAnimationFrame(tick);
          }
        }

        function stop() {
          if (frameId) {
            window.cancelAnimationFrame(frameId);
            frameId = 0;
          }
        }

        function handleContextLost(event) {
          event.preventDefault();
          contextLost = true;
          stop();
        }

        function handleContextRestored() {
          contextLost = false;
          resizeGL();
          start();
        }

        const resizeObserver = new ResizeObserver(() => {
          resizeGL();
          if (reducedMotionQuery.matches) {
            renderScene(2200);
          }
        });

        const intersectionObserver = new IntersectionObserver(
          (entries) => {
            isVisible = entries[0]?.isIntersecting ?? true;
            if (isVisible) {
              start();
            } else {
              stop();
            }
          },
          { threshold: 0.04 }
        );

        function handleVisibility() {
          if (document.hidden) {
            stop();
          } else {
            start();
          }
        }

        function handleMotionChange() {
          stop();
          start();
        }

        resizeGL();
        resizeObserver.observe(wrapper);
        intersectionObserver.observe(wrapper);
        window.addEventListener("pointermove", handlePointerMove, { passive: true });
        wrapper.addEventListener("pointerleave", handlePointerLeave);
        canvas.addEventListener("webglcontextlost", handleContextLost);
        canvas.addEventListener("webglcontextrestored", handleContextRestored);
        document.addEventListener("visibilitychange", handleVisibility);
        reducedMotionQuery.addEventListener("change", handleMotionChange);
        start();

        return () => {
          stop();
          resizeObserver.disconnect();
          intersectionObserver.disconnect();
          window.removeEventListener("pointermove", handlePointerMove);
          wrapper.removeEventListener("pointerleave", handlePointerLeave);
          canvas.removeEventListener("webglcontextlost", handleContextLost);
          canvas.removeEventListener("webglcontextrestored", handleContextRestored);
          document.removeEventListener("visibilitychange", handleVisibility);
          reducedMotionQuery.removeEventListener("change", handleMotionChange);
        };
      }
    }

    const ctx2d = canvas.getContext("2d");
    if (!ctx2d) {
      return;
    }

    let w2d = 1;
    let h2d = 1;

    function resize2d() {
      const rect = wrapper.getBoundingClientRect();
      const dpr2 = Math.min(window.devicePixelRatio || 1, 2);
      w2d = Math.max(1, Math.floor(rect.width));
      h2d = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(w2d * dpr2);
      canvas.height = Math.floor(h2d * dpr2);
      canvas.style.width = `${w2d}px`;
      canvas.style.height = `${h2d}px`;
      ctx2d.setTransform(dpr2, 0, 0, dpr2, 0, 0);
    }

    function drawFallback(nowMs) {
      const t = reducedMotionQuery.matches ? 1.5 : nowMs * 0.001;
      ctx2d.clearRect(0, 0, w2d, h2d);
      const cx = w2d * 0.5;
      const cy = h2d * 0.5;
      const radius = Math.min(w2d, h2d) * 0.28;

      const glow = ctx2d.createRadialGradient(cx, cy, radius * 0.2, cx, cy, radius * 1.9);
      glow.addColorStop(0, "rgba(76, 215, 246, 0.28)");
      glow.addColorStop(0.45, "rgba(139, 92, 246, 0.22)");
      glow.addColorStop(1, "rgba(10, 6, 24, 0)");
      ctx2d.fillStyle = glow;
      ctx2d.fillRect(0, 0, w2d, h2d);

      const sphereGrad = ctx2d.createRadialGradient(
        cx - radius * 0.35,
        cy - radius * 0.35,
        radius * 0.08,
        cx,
        cy,
        radius
      );
      sphereGrad.addColorStop(0, "rgba(76, 215, 246, 0.28)");
      sphereGrad.addColorStop(0.45, "rgba(22, 16, 48, 0.92)");
      sphereGrad.addColorStop(0.88, "rgba(8, 6, 22, 0.96)");
      sphereGrad.addColorStop(1, "rgba(168, 85, 247, 0.6)");

      ctx2d.beginPath();
      ctx2d.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx2d.fillStyle = sphereGrad;
      ctx2d.fill();

      ctx2d.save();
      ctx2d.translate(cx, cy);
      ctx2d.rotate(0.45 + t * 0.15);
      ctx2d.strokeStyle = "rgba(76, 215, 246, 0.55)";
      ctx2d.lineWidth = 1.6;
      ctx2d.beginPath();
      ctx2d.ellipse(0, 0, radius * 1.48, radius * 0.44, 0, 0, Math.PI * 2);
      ctx2d.stroke();

      ctx2d.rotate(-0.95);
      ctx2d.strokeStyle = "rgba(232, 69, 255, 0.45)";
      ctx2d.beginPath();
      ctx2d.ellipse(0, 0, radius * 1.72, radius * 0.52, 0, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.restore();
    }

    function tick2d(nowMs) {
      if (!isVisible || document.hidden || reducedMotionQuery.matches) {
        frameId = 0;
        return;
      }
      drawFallback(nowMs);
      frameId = window.requestAnimationFrame(tick2d);
    }

    resize2d();
    const ro2d = new ResizeObserver(() => {
      resize2d();
      drawFallback(1500);
    });
    ro2d.observe(wrapper);

    if (reducedMotionQuery.matches) {
      drawFallback(1500);
    } else {
      frameId = window.requestAnimationFrame(tick2d);
    }

    return () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
      ro2d.disconnect();
    };
  }, []);

  return (
    <div ref={wrapperRef} className="hero-3d-stage" aria-hidden="true">
      <div className="hero-3d-aura-primary" />
      <div className="hero-3d-aura-secondary" />
      <canvas ref={canvasRef} className="hero-3d-canvas" />
      <noscript>
        <div className="hero-3d-fallback" />
      </noscript>
    </div>
  );
}
