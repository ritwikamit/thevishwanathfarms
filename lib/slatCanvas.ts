export interface SlatLayerConfig {
  gamma?: number;
  blackPoint?: number;
  whitePoint?: number;
  threshold?: number;
  xSquares?: number;
  ySquares?: number;
  minSquareWidth?: string | number;
  maxSquareWidth?: string | number;
  x?: string | number;
  y?: string | number;
  width?: string | number;
  height?: string | number;
  bgOpacity?: number;
  fillOpacity?: number;
}

export interface SlatLayer {
  type: "image" | "video" | "canvas";
  src?: string;
  el?: HTMLCanvasElement | HTMLImageElement | HTMLVideoElement;
  uv?: { x: number; y: number; w: number; h: number };
  flipX?: boolean;
  flipY?: boolean;
  loop?: boolean;
  cut?: number;
  fade?: number;
  config: SlatLayerConfig;
}

export interface SlatOptions {
  bg: string;
  fill: string;
  bgOpacity?: number;
  fillOpacity?: number;
}

export interface SlatController {
  destroy: () => void;
  renderNow: () => void;
  ready: Promise<void>;
}

interface SharedVideoEntry {
  video: HTMLVideoElement;
  refCount: number;
  loop: boolean;
}

const sharedVideos = new Map<string, SharedVideoEntry>();

function getSharedVideo(src: string, loop = true): SharedVideoEntry {
  const existing = sharedVideos.get(src);
  if (existing) {
    return existing;
  }
  const video = document.createElement("video");
  video.src = src;
  video.muted = true;
  video.playsInline = true;
  video.setAttribute("playsinline", "");
  video.setAttribute("muted", "");
  video.crossOrigin = "anonymous";
  video.preload = "auto";
  video.loop = loop;
  const entry: SharedVideoEntry = { video, refCount: 0, loop };
  sharedVideos.set(src, entry);
  return entry;
}

function retainVideo(src: string, loop: boolean) {
  const entry = getSharedVideo(src, loop);
  entry.refCount += 1;
  if (entry.refCount === 1) {
    if (entry.loop || !entry.video.ended) {
      entry.video.play().catch(() => {});
    }
  }
}

function releaseVideo(src: string) {
  const entry = sharedVideos.get(src);
  if (!entry) return;
  entry.refCount = Math.max(0, entry.refCount - 1);
  if (entry.refCount === 0) {
    entry.video.pause();
  }
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const n = parseInt(full, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function parseLength(
  val: string | number | undefined,
  canvasDimPx: number,
  cssWidthPx: number,
  cssHeightPx: number,
  dpr: number,
  fallbackPct: number
): number {
  if (val === undefined) return fallbackPct * canvasDimPx;
  if (typeof val === "number") {
    return val * dpr;
  }
  const s = val.trim();
  if (s.endsWith("%")) {
    return (parseFloat(s) / 100) * canvasDimPx;
  }
  if (s.endsWith("vw")) {
    return (parseFloat(s) / 100) * cssWidthPx * dpr;
  }
  if (s.endsWith("vh")) {
    return (parseFloat(s) / 100) * cssHeightPx * dpr;
  }
  if (s.endsWith("px")) {
    return parseFloat(s) * dpr;
  }
  const n = parseFloat(s);
  return Number.isFinite(n) ? n * dpr : fallbackPct * canvasDimPx;
}

function parsePctNumber(val: string | number | undefined, fallback: number): number {
  if (val === undefined) return fallback;
  if (typeof val === "number") return val;
  const s = val.trim();
  if (s.endsWith("%")) return parseFloat(s) / 100;
  const n = parseFloat(s);
  return Number.isFinite(n) ? n : fallback;
}

const VERT_SRC = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision highp float;

uniform sampler2D u_tex;
uniform vec2 u_texSize;
uniform vec4 u_rect;
uniform vec2 u_grid;
uniform vec4 u_uv;
uniform float u_flipX;
uniform float u_flipY;
uniform float u_cut;
uniform float u_gamma;
uniform float u_blackPoint;
uniform float u_whitePoint;
uniform float u_threshold;
uniform float u_fade;
uniform float u_minW;
uniform float u_maxW;
uniform vec3 u_bg;
uniform vec3 u_fill;
uniform float u_bgOpacity;
uniform float u_fillOpacity;

bool isCut(vec4 s) {
  return s.a < 0.01 || (s.r < u_cut && s.g < u_cut && s.b < u_cut);
}

void main() {
  if (
    gl_FragCoord.x < u_rect.x ||
    gl_FragCoord.x > u_rect.x + u_rect.z ||
    gl_FragCoord.y < u_rect.y ||
    gl_FragCoord.y > u_rect.y + u_rect.w
  ) {
    discard;
  }

  vec2 lc = (gl_FragCoord.xy - u_rect.xy) / u_rect.zw;
  vec2 ci = floor(lc * u_grid);
  vec2 cc0 = (ci + 0.5) / u_grid;

  if (u_flipX > 0.5) cc0.x = 1.0 - cc0.x;
  if (u_flipY > 0.5) cc0.y = 1.0 - cc0.y;

  vec2 sampleUV = u_uv.xy + cc0 * u_uv.zw;
  vec4 tex = texture2D(u_tex, sampleUV);
  if (isCut(tex)) discard;

  vec2 ts = 1.0 / u_texSize;
  for (int dx = -1; dx <= 1; dx++) {
    for (int dy = -1; dy <= 1; dy++) {
      if (dx == 0 && dy == 0) continue;
      vec2 nuv = clamp(sampleUV + vec2(float(dx), float(dy)) * ts, 0.0, 1.0);
      if (isCut(texture2D(u_tex, nuv))) discard;
    }
  }

  vec3 rgb = tex.rgb;
  if (abs(u_gamma - 1.0) > 0.001) {
    rgb = pow(max(rgb, vec3(0.0)), vec3(u_gamma));
  }

  float denom = u_whitePoint - u_blackPoint;
  if (abs(denom) < 0.0001) {
    denom = denom >= 0.0 ? 0.0001 : -0.0001;
  }
  rgb = clamp((rgb * 255.0 - u_blackPoint) / denom, 0.0, 1.0);

  float br = ((rgb.r + rgb.g + rgb.b) / 3.0) * tex.a;

  if (u_fade > 0.0) {
    br = mix(br, 1.0, 1.0 - smoothstep(0.0, u_fade, lc.y));
  }

  if (br > u_threshold / 255.0) {
    if (u_bgOpacity <= 0.001) discard;
    gl_FragColor = vec4(u_bg, u_bgOpacity);
    return;
  }

  float lw = (1.0 - br) * (u_maxW - u_minW) + u_minW;
  float cellLocalX = fract(lc.x * u_grid.x);

  if (abs(cellLocalX - 0.5) < lw * 0.5) {
    if (u_fillOpacity <= 0.001) discard;
    gl_FragColor = vec4(u_fill, u_fillOpacity);
  } else {
    if (u_bgOpacity <= 0.001) discard;
    gl_FragColor = vec4(u_bg, u_bgOpacity);
  }
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader {
  const sh = gl.createShader(type)!;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    const info = gl.getShaderInfoLog(sh);
    gl.deleteShader(sh);
    throw new Error("Shader compile error: " + info);
  }
  return sh;
}

interface LayerRuntime {
  layer: SlatLayer;
  texture: WebGLTexture | null;
  sourceEl: HTMLImageElement | HTMLVideoElement | HTMLCanvasElement | null;
  videoSrc: string | null;
  smallCanvas: HTMLCanvasElement;
  smallCtx: CanvasRenderingContext2D;
  scratchA: HTMLCanvasElement;
  scratchACtx: CanvasRenderingContext2D;
  scratchB: HTMLCanvasElement;
  scratchBCtx: CanvasRenderingContext2D;
  tw: number;
  th: number;
  uploaded: boolean;
  lastVideoTime: number;
  ready: boolean;
}

function averageIntoSmall(
  rt: LayerRuntime,
  src: HTMLImageElement | HTMLVideoElement | HTMLCanvasElement,
  srcW: number,
  srcH: number,
  xSquares: number,
  ySquares: number
) {
  const tw = Math.max(1, Math.round(xSquares * 3));
  const th = Math.max(1, Math.round(ySquares * 3));
  rt.tw = tw;
  rt.th = th;

  if (rt.smallCanvas.width !== tw || rt.smallCanvas.height !== th) {
    rt.smallCanvas.width = tw;
    rt.smallCanvas.height = th;
  }

  let curSource: HTMLImageElement | HTMLVideoElement | HTMLCanvasElement = src;
  let cw = srcW;
  let ch = srcH;
  let toggle = false;

  while (cw * 0.5 > tw && ch * 0.5 > th) {
    const nw = Math.max(tw, Math.floor(cw * 0.5));
    const nh = Math.max(th, Math.floor(ch * 0.5));
    const target = toggle ? rt.scratchB : rt.scratchA;
    const tctx = toggle ? rt.scratchBCtx : rt.scratchACtx;
    if (target.width !== nw || target.height !== nh) {
      target.width = nw;
      target.height = nh;
    }
    tctx.fillStyle = "#000";
    tctx.fillRect(0, 0, nw, nh);
    tctx.imageSmoothingEnabled = true;
    tctx.imageSmoothingQuality = "high";
    tctx.drawImage(curSource, 0, 0, nw, nh);
    curSource = target;
    cw = nw;
    ch = nh;
    toggle = !toggle;
  }

  rt.smallCtx.fillStyle = "#000";
  rt.smallCtx.fillRect(0, 0, tw, th);
  rt.smallCtx.imageSmoothingEnabled = true;
  rt.smallCtx.imageSmoothingQuality = "high";
  rt.smallCtx.drawImage(curSource, 0, 0, tw, th);
}

export function slatCanvas(
  canvas: HTMLCanvasElement,
  layers: SlatLayer[],
  options: SlatOptions
): SlatController {
  const maybeGl =
    (canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      premultipliedAlpha: false,
    }) as WebGLRenderingContext | null) ||
    (canvas.getContext("experimental-webgl", {
      alpha: true,
      antialias: false,
      premultipliedAlpha: false,
    }) as WebGLRenderingContext | null);

  if (!maybeGl) {
    return {
      destroy: () => {},
      renderNow: () => {},
      ready: Promise.resolve(),
    };
  }
  const gl: WebGLRenderingContext = maybeGl;

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);

  const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
  const prog = gl.createProgram()!;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const buf = gl.createBuffer()!;
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW
  );
  const aPos = gl.getAttribLocation(prog, "a_pos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const loc = {
    u_tex: gl.getUniformLocation(prog, "u_tex"),
    u_texSize: gl.getUniformLocation(prog, "u_texSize"),
    u_rect: gl.getUniformLocation(prog, "u_rect"),
    u_grid: gl.getUniformLocation(prog, "u_grid"),
    u_uv: gl.getUniformLocation(prog, "u_uv"),
    u_flipX: gl.getUniformLocation(prog, "u_flipX"),
    u_flipY: gl.getUniformLocation(prog, "u_flipY"),
    u_cut: gl.getUniformLocation(prog, "u_cut"),
    u_gamma: gl.getUniformLocation(prog, "u_gamma"),
    u_blackPoint: gl.getUniformLocation(prog, "u_blackPoint"),
    u_whitePoint: gl.getUniformLocation(prog, "u_whitePoint"),
    u_threshold: gl.getUniformLocation(prog, "u_threshold"),
    u_fade: gl.getUniformLocation(prog, "u_fade"),
    u_minW: gl.getUniformLocation(prog, "u_minW"),
    u_maxW: gl.getUniformLocation(prog, "u_maxW"),
    u_bg: gl.getUniformLocation(prog, "u_bg"),
    u_fill: gl.getUniformLocation(prog, "u_fill"),
    u_bgOpacity: gl.getUniformLocation(prog, "u_bgOpacity"),
    u_fillOpacity: gl.getUniformLocation(prog, "u_fillOpacity"),
  };

  const bgRgb = hexToRgb(options.bg);
  const fillRgb = hexToRgb(options.fill);
  const defaultBgOpacity = options.bgOpacity ?? 1;
  const defaultFillOpacity = options.fillOpacity ?? 1;

  let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  let cssW = canvas.clientWidth || 1;
  let cssH = canvas.clientHeight || 1;
  let destroyed = false;
  let inView = false;
  let rafId = 0;

  const updateSize = () => {
    if (destroyed) return;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const rect = canvas.getBoundingClientRect();
    cssW = Math.max(1, rect.width);
    cssH = Math.max(1, rect.height);
    const pw = Math.max(1, Math.round(cssW * dpr));
    const ph = Math.max(1, Math.round(cssH * dpr));
    if (canvas.width !== pw || canvas.height !== ph) {
      canvas.width = pw;
      canvas.height = ph;
    }
    gl.viewport(0, 0, pw, ph);
  };

  updateSize();

  const readyPromises: Promise<void>[] = [];
  const retainedVideoSrcs: string[] = [];

  const runtimes: LayerRuntime[] = layers.map((layer) => {
    const smallCanvas = document.createElement("canvas");
    const scratchA = document.createElement("canvas");
    const scratchB = document.createElement("canvas");
    const rt: LayerRuntime = {
      layer,
      texture: gl.createTexture(),
      sourceEl: null,
      videoSrc: null,
      smallCanvas,
      smallCtx: smallCanvas.getContext("2d")!,
      scratchA,
      scratchACtx: scratchA.getContext("2d")!,
      scratchB,
      scratchBCtx: scratchB.getContext("2d")!,
      tw: 1,
      th: 1,
      uploaded: false,
      lastVideoTime: -1,
      ready: false,
    };

    gl.bindTexture(gl.TEXTURE_2D, rt.texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    if (layer.type === "canvas" && layer.el) {
      rt.sourceEl = layer.el;
      rt.ready = true;
    } else if (layer.type === "image") {
      if (layer.el instanceof HTMLImageElement) {
        rt.sourceEl = layer.el;
        if (layer.el.complete && layer.el.naturalWidth > 0) {
          rt.ready = true;
        } else {
          readyPromises.push(
            new Promise<void>((res) => {
              const img = layer.el as HTMLImageElement;
              img.addEventListener("load", () => {
                rt.ready = true;
                drawFrame();
                res();
              });
              img.addEventListener("error", () => res());
            })
          );
        }
      } else if (layer.src) {
        const img = new Image();
        img.crossOrigin = "anonymous";
        rt.sourceEl = img;
        readyPromises.push(
          new Promise<void>((res) => {
            img.onload = () => {
              rt.ready = true;
              drawFrame();
              res();
            };
            img.onerror = () => res();
          })
        );
        img.src = layer.src;
      }
    } else if (layer.type === "video" && layer.src) {
      const loop = layer.loop !== undefined ? layer.loop : true;
      const entry = getSharedVideo(layer.src, loop);
      rt.sourceEl = entry.video;
      rt.videoSrc = layer.src;
      if (entry.video.readyState >= 2) {
        rt.ready = true;
      } else {
        readyPromises.push(
          new Promise<void>((res) => {
            const onReady = () => {
              rt.ready = true;
              drawFrame();
              res();
            };
            entry.video.addEventListener("loadeddata", onReady, { once: true });
            entry.video.addEventListener("canplay", onReady, { once: true });
            entry.video.addEventListener("error", () => res(), { once: true });
          })
        );
      }
    }

    return rt;
  });

  const timeoutPromise = new Promise<void>((res) => {
    setTimeout(res, 8000);
  });

  const ready = Promise.race([Promise.all(readyPromises).then(() => {}), timeoutPromise]);

  function drawFrame() {
    if (destroyed) return;
    const W = canvas.width;
    const H = canvas.height;
    if (W <= 0 || H <= 0) return;

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    for (let i = 0; i < runtimes.length; i++) {
      const rt = runtimes[i];
      const { layer } = rt;
      const cfg = layer.config;
      const xSquares = cfg.xSquares ?? 100;
      const ySquares = cfg.ySquares ?? 100;

      if (layer.type === "video") {
        const vid = rt.sourceEl as HTMLVideoElement | null;
        if (!vid || vid.readyState < 2 || vid.videoWidth === 0 || vid.videoHeight === 0) {
          continue;
        }
        if (!rt.uploaded || vid.currentTime !== rt.lastVideoTime) {
          averageIntoSmall(rt, vid, vid.videoWidth, vid.videoHeight, xSquares, ySquares);
          gl.bindTexture(gl.TEXTURE_2D, rt.texture);
          gl.texImage2D(
            gl.TEXTURE_2D,
            0,
            gl.RGBA,
            gl.RGBA,
            gl.UNSIGNED_BYTE,
            rt.smallCanvas
          );
          rt.uploaded = true;
          rt.lastVideoTime = vid.currentTime;
        }
      } else if (layer.type === "image") {
        const img = rt.sourceEl as HTMLImageElement | null;
        if (!img || !img.complete || img.naturalWidth === 0) {
          continue;
        }
        if (!rt.uploaded) {
          averageIntoSmall(rt, img, img.naturalWidth, img.naturalHeight, xSquares, ySquares);
          gl.bindTexture(gl.TEXTURE_2D, rt.texture);
          gl.texImage2D(
            gl.TEXTURE_2D,
            0,
            gl.RGBA,
            gl.RGBA,
            gl.UNSIGNED_BYTE,
            rt.smallCanvas
          );
          rt.uploaded = true;
        }
      } else if (layer.type === "canvas") {
        const c = rt.sourceEl as HTMLCanvasElement | null;
        if (!c || c.width === 0 || c.height === 0) {
          continue;
        }
        if (!rt.uploaded) {
          averageIntoSmall(rt, c, c.width, c.height, xSquares, ySquares);
          gl.bindTexture(gl.TEXTURE_2D, rt.texture);
          gl.texImage2D(
            gl.TEXTURE_2D,
            0,
            gl.RGBA,
            gl.RGBA,
            gl.UNSIGNED_BYTE,
            rt.smallCanvas
          );
          rt.uploaded = true;
        }
      }

      const rx = parseLength(cfg.x, W, cssW, cssH, dpr, 0);
      const ry = parseLength(cfg.y, H, cssW, cssH, dpr, 0);
      const rw = parseLength(cfg.width, W, cssW, cssH, dpr, 1);
      const rh = parseLength(cfg.height, H, cssW, cssH, dpr, 1);
      const by = H - ry - rh;

      const gamma = cfg.gamma ?? 1;
      const blackPoint = cfg.blackPoint ?? 0;
      const whitePoint = cfg.whitePoint ?? 255;
      const threshold = cfg.threshold ?? 255;
      const minW = parsePctNumber(cfg.minSquareWidth, -0.02);
      const maxW = parsePctNumber(cfg.maxSquareWidth, 1.02);
      const bgOpacity = cfg.bgOpacity ?? defaultBgOpacity;
      const fillOpacity = cfg.fillOpacity ?? defaultFillOpacity;
      const cut =
        layer.cut !== undefined
          ? layer.cut
          : layer.type === "video"
          ? 0.01
          : 0.035;
      const fade = layer.fade ?? 0;
      const uv = layer.uv ?? { x: 0, y: 0, w: 1, h: 1 };

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, rt.texture);
      gl.uniform1i(loc.u_tex, 0);
      gl.uniform2f(loc.u_texSize, rt.tw, rt.th);
      gl.uniform4f(loc.u_rect, rx, by, rw, rh);
      gl.uniform2f(loc.u_grid, xSquares, ySquares);
      gl.uniform4f(loc.u_uv, uv.x, uv.y, uv.w, uv.h);
      gl.uniform1f(loc.u_flipX, layer.flipX ? 1 : 0);
      gl.uniform1f(loc.u_flipY, layer.flipY ? 1 : 0);
      gl.uniform1f(loc.u_cut, cut);
      gl.uniform1f(loc.u_gamma, gamma);
      gl.uniform1f(loc.u_blackPoint, blackPoint);
      gl.uniform1f(loc.u_whitePoint, whitePoint);
      gl.uniform1f(loc.u_threshold, threshold);
      gl.uniform1f(loc.u_fade, fade);
      gl.uniform1f(loc.u_minW, minW);
      gl.uniform1f(loc.u_maxW, maxW);
      gl.uniform3f(loc.u_bg, bgRgb[0], bgRgb[1], bgRgb[2]);
      gl.uniform3f(loc.u_fill, fillRgb[0], fillRgb[1], fillRgb[2]);
      gl.uniform1f(loc.u_bgOpacity, bgOpacity);
      gl.uniform1f(loc.u_fillOpacity, fillOpacity);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }
  }

  function tick() {
    if (destroyed || !inView) {
      rafId = 0;
      return;
    }
    drawFrame();
    rafId = requestAnimationFrame(tick);
  }

  function syncVideos(active: boolean) {
    if (active) {
      for (const rt of runtimes) {
        if (rt.videoSrc && !retainedVideoSrcs.includes(rt.videoSrc)) {
          retainedVideoSrcs.push(rt.videoSrc);
          retainVideo(rt.videoSrc, rt.layer.loop !== false);
        }
      }
    } else {
      while (retainedVideoSrcs.length > 0) {
        const src = retainedVideoSrcs.pop()!;
        releaseVideo(src);
      }
    }
  }

  const ro = new ResizeObserver(() => {
    updateSize();
    drawFrame();
  });
  ro.observe(canvas);

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const visible = entry.isIntersecting;
        if (visible !== inView) {
          inView = visible;
          syncVideos(inView);
          if (inView && !rafId) {
            rafId = requestAnimationFrame(tick);
          } else if (!inView && rafId) {
            cancelAnimationFrame(rafId);
            rafId = 0;
          }
        }
      }
    },
    { rootMargin: "20% 0px 20% 0px" }
  );
  io.observe(canvas);

  // Initial draw
  drawFrame();

  return {
    destroy: () => {
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      syncVideos(false);
      for (const rt of runtimes) {
        if (rt.texture) gl.deleteTexture(rt.texture);
      }
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    },
    renderNow: () => drawFrame(),
    ready,
  };
}
