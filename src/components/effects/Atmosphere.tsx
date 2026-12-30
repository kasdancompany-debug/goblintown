"use client";

/**
 * <Atmosphere/> — real-time WebGL atmosphere: drifting volumetric fog, god-rays from a light
 * source, floating embers and pointer-reactive depth. Zero dependencies; a single fragment shader.
 *
 * - Outputs premultiplied light (alpha = brightest channel), so it only ever adds light to the artwork beneath.
 * - Pauses when off-screen or when the tab is hidden; renders at reduced resolution for speed.
 * - Respects prefers-reduced-motion (renders one still frame) and fails silently without WebGL,
 *   leaving the CSS fog fallback in place.
 */
import { useEffect, useRef } from "react";

type Props = {
  /** light source in 0–1 screen space (y measured from the top) */
  light?: [number, number];
  intensity?: number;
  fog?: number;
  embers?: number;
  rays?: number;
  /** warm = candlelight, cool = moonlit moss */
  tint?: "warm" | "cool" | "verdant";
  className?: string;
  /** optional external scroll progress (0–1) that pushes the light/fog forward */
  progressRef?: React.RefObject<number>;
};

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

const FRAG = `
precision mediump float;
uniform vec2 uRes;uniform float uTime;uniform vec2 uMouse;uniform vec2 uLight;
uniform float uIntensity;uniform float uFog;uniform float uEmbers;uniform float uRays;uniform float uProgress;
uniform vec3 uTint;uniform float uFade;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);
return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
void main(){
  vec2 uv=gl_FragCoord.xy/uRes;uv.y=1.-uv.y;
  float asp=uRes.x/uRes.y;
  vec2 p=uv;p.x*=asp;
  vec2 m=(uMouse-.5);
  float t=uTime*.035;
  // --- fog: two parallax layers that react to the pointer at different depths
  vec2 q=p*1.8+vec2(t*1.4,0.)+m*.08;
  vec2 warp=vec2(fbm(q+t),fbm(q-t*.7));
  float f1=fbm(q+warp*1.3);
  float f2=fbm(p*3.6-vec2(t*2.3,t*.3)+m*.18);
  float low=smoothstep(.05,.95,uv.y);
  float fog=smoothstep(.38,.92,f1*.7+f2*.4)*mix(.35,1.,low)*uFog;
  // --- light
  vec2 lp=uLight;lp.x*=asp;
  vec2 d=p-lp;float dist=length(d);
  float ang=atan(d.y,d.x);
  float shafts=fbm(vec2(ang*7.,t*3.))*fbm(vec2(ang*13.+3.,-t*2.));
  shafts=pow(shafts,1.6)*2.2;
  float down=smoothstep(-.3,.6,d.y/(dist+.001));
  float fall=exp(-dist*(2.6-uProgress*1.2));
  float core=exp(-dist*(9.-uProgress*5.))*(.7+uProgress*1.6);
  vec3 parch=vec3(.914,.851,.714);
  vec3 col=vec3(0.);
  vec3 fogCol=mix(parch*.38,uTint*1.1,clamp(fall*1.8,0.,1.));
  col+=fogCol*fog*.6;
  col+=uTint*shafts*fall*down*.45*uRays;
  col+=mix(uTint,vec3(1.,.95,.85),.5)*core;
  // --- embers: three depth layers drifting upward with a sway
  for(int i=0;i<3;i++){
    float fi=float(i);float sc=9.+fi*7.;
    vec2 e=p*sc;e.y+=uTime*(.22+fi*.1)*sc*.08;
    e.x+=sin(e.y*.35+fi*2.1+uTime*.4)*.45+m.x*(fi+1.)*.6;
    vec2 cell=floor(e);vec2 fr=fract(e)-.5;
    float h=hash(cell+fi*17.31);
    if(h>.9){
      vec2 off=vec2(hash(cell+3.1),hash(cell+7.7))-.5;off*=.6;
      float r=length(fr-off);
      float flick=.55+.45*sin(uTime*(1.5+h*4.)+h*60.);
      float ember=smoothstep(.07+fi*.015,0.,r)*flick;
      col+=vec3(1.,.74,.42)*ember*(1.3-fi*.25)*uEmbers*(.4+low*.8);
    }
  }
  // gentle vignette so the edges stay cinematic
  float vig=smoothstep(1.25,.35,length((uv-.5)*vec2(1.2,1.)));
  col*=uIntensity*uFade*mix(.6,1.,vig);
  col=clamp(col,0.,1.);
  float a=max(max(col.r,col.g),col.b);
  gl_FragColor=vec4(col,a);
}`;

const TINTS = {
  warm: [0.953, 0.741, 0.447],
  cool: [0.62, 0.85, 0.78],
  verdant: [0.83, 0.9, 0.63],
} as const;

export function Atmosphere({
  light = [0.5, 0.45],
  intensity = 1,
  fog = 1,
  embers = 1,
  rays = 1,
  tint = "warm",
  className = "",
  progressRef,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [lx, ly] = light;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: "low-power" });
    if (!gl || gl.isContextLost()) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        console.warn("[Atmosphere] shader error", gl.getShaderInfoLog(s));
        return null;
      }
      return s;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = u("uRes"), uTime = u("uTime"), uMouse = u("uMouse"), uLight = u("uLight");
    const uInt = u("uIntensity"), uFog = u("uFog"), uEmb = u("uEmbers"), uRays = u("uRays"), uProg = u("uProgress"), uTint = u("uTint"), uFade = u("uFade");
    gl.uniform2f(uLight, lx, ly);
    gl.uniform1f(uInt, intensity);
    gl.uniform1f(uFog, fog);
    gl.uniform1f(uEmb, embers);
    gl.uniform1f(uRays, rays);
    gl.uniform3fv(uTint, TINTS[tint] as unknown as number[]);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scale = Math.min(window.devicePixelRatio || 1, 1.5) * (window.innerWidth < 768 ? 0.45 : 0.6);
    const resize = () => {
      const w = Math.max(1, Math.floor(canvas.clientWidth * scale));
      const h = Math.max(1, Math.floor(canvas.clientHeight * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(uRes, w, h);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    const onMove = (e: PointerEvent) => {
      mouse.tx = e.clientX / window.innerWidth;
      mouse.ty = e.clientY / window.innerHeight;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) loop();
    });
    io.observe(canvas);

    let raf = 0;
    const start = performance.now();
    const draw = (now: number) => {
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      gl.uniform1f(uTime, (now - start) / 1000 + 20);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform1f(uProg, progressRef?.current ?? 0);
      gl.uniform1f(uFade, reduce ? 1 : Math.min(1, (now - start) / 1800));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = () => {
      cancelAnimationFrame(raf);
      const tick = (now: number) => {
        if (!visible || document.hidden) return;
        draw(now);
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const onVis = () => !document.hidden && visible && loop();
    document.addEventListener("visibilitychange", onVis);

    gl.clearColor(0, 0, 0, 0);
    if (reduce) draw(performance.now());
    else loop();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
      // Free GPU resources but keep the context alive: React may remount (StrictMode/HMR)
      // and getContext() returns this same context.
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [lx, ly, intensity, fog, embers, rays, tint, progressRef]);

  // opacity < 1 keeps the canvas in the normal compositing path; some GPUs promote a
  // fully-opaque WebGL canvas to a hardware overlay that ignores alpha/blending.
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full opacity-90 [mix-blend-mode:plus-lighter] ${className}`}
    />
  );
}
