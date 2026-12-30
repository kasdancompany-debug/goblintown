"use client";

/**
 * Cinematic hero — a multi-plane parallax diorama with a live WebGL atmosphere.
 * Scroll pushes the camera through the Goblin Gate: planes separate at different depths, the
 * foreground trees part, the portal light blooms and the copy dissolves. Pointer movement adds
 * subtle depth. When a hero video is configured it replaces the illustrated diorama.
 * Reduced motion → a still, fully readable composition.
 */
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { MapPin, Play } from "lucide-react";
import { media } from "@/config/media";
import { cta, isPreOpening } from "@/config/site";
import { Wordmark } from "@/components/brand/Brand";
import { Atmosphere } from "@/components/effects/Atmosphere";
import { VideoModal } from "@/components/media/VideoModal";

type MV = ReturnType<typeof useMotionValue<number>>;
function useDepth(sx: MV, sy: MV, d: number) {
  const x = useTransform(sx, (v) => v * -d * 40);
  const y = useTransform(sy, (v) => v * -d * 24);
  return { x, y };
}

type Style = React.ComponentProps<typeof motion.div>["style"];
/** One diorama plane: outer element follows scroll, inner element follows the pointer. */
function Plane({ src, reduce, scroll, depth, origin = "50% 50%" }: { src: string; reduce: boolean | null; scroll: Style; depth: Style; origin?: string }) {
  return (
    <motion.div className="absolute inset-[-6%] will-change-transform" style={reduce ? undefined : { ...scroll, transformOrigin: origin }}>
      <motion.div className="absolute inset-0" style={reduce ? undefined : depth}>
        <Image src={src} alt="" fill priority unoptimized sizes="100vw" className="object-cover" />
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [trailer, setTrailer] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const progressRef = useRef(0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.4 });
  useMotionValueEvent(p, "change", (v) => (progressRef.current = v));

  // pointer depth
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 40, damping: 18 });
  const smy = useSpring(my, { stiffness: 40, damping: 18 });
  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mx, my, reduce]);

  const d0 = useDepth(smx, smy, 0.15);
  const d1 = useDepth(smx, smy, 0.35);
  const d2 = useDepth(smx, smy, 0.7);
  const d3 = useDepth(smx, smy, 1.2);

  // scroll choreography: camera pushes into the gate
  const skyScale = useTransform(p, [0, 1], [1.05, 1.25]);
  const skyY = useTransform(p, [0, 1], ["0%", "8%"]);
  const midScale = useTransform(p, [0, 1], [1.05, 2.6]);
  const midY = useTransform(p, [0, 1], ["0%", "14%"]);
  const nearScale = useTransform(p, [0, 1], [1.05, 3.4]);
  const nearY = useTransform(p, [0, 1], ["0%", "40%"]);
  const foreScale = useTransform(p, [0, 1], [1.08, 4.4]);
  const foreOpacity = useTransform(p, [0, 0.7], [1, 0]);
  const bloom = useTransform(p, [0.3, 0.8], [0, 1]);
  const passThrough = useTransform(p, [0.74, 0.92], [0, 1]);
  const copyOpacity = useTransform(p, [0, 0.32], [1, 0]);
  const copyY = useTransform(p, [0, 0.4], ["0%", "-30%"]);
  const copyBlur = useTransform(p, [0, 0.35], ["blur(0px)", "blur(8px)"]);

  const heroVideo = media.video.heroLoop;
  const useVideo = Boolean(heroVideo.src) && !videoFailed;
  const L = media.hero.layers;

  return (
    <section ref={ref} className="relative h-[200svh] bg-midnight" aria-labelledby="hero-title">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* ---- diorama ---- */}
        {useVideo ? (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster={heroVideo.poster}
            onError={() => setVideoFailed(true)}
            aria-hidden="true"
          >
            <source src={heroVideo.src!} type="video/mp4" />
          </video>
        ) : (
          <div className="absolute inset-0" aria-hidden="true">
            <Plane src={L.sky} reduce={reduce} scroll={{ scale: skyScale, y: skyY }} depth={d0} />
            <Plane src={L.mid} reduce={reduce} scroll={{ scale: midScale, y: midY }} depth={d1} origin="50% 62%" />
            <Plane src={L.near} reduce={reduce} scroll={{ scale: nearScale, y: nearY }} depth={d2} origin="50% 70%" />
            <Plane src={L.fore} reduce={reduce} scroll={{ scale: foreScale, opacity: foreOpacity }} depth={d3} origin="50% 80%" />
          </div>
        )}
        <span className="sr-only">{media.hero.poster.alt}</span>

        {/* ---- atmosphere ---- */}
        <div className="fog-layer" aria-hidden="true" />
        <Atmosphere light={[0.5, 0.52]} progressRef={progressRef} intensity={1.05} />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,#fff4dc_0%,#f3bd72_22%,rgba(243,189,114,0)_60%)] mix-blend-screen"
          style={{ opacity: reduce ? 0 : bloom }}
        />
        {/* pass through the gate: the light floods, then settles into the next chapter */}
        <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 bg-midnight" style={{ opacity: reduce ? 0 : passThrough }} />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,9,7,0.55)_0%,rgba(5,9,7,0)_30%,rgba(5,9,7,0)_55%,rgba(5,9,7,0.85)_100%)]" />

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_45%_at_50%_52%,rgba(22,13,5,0.72),transparent_100%)] sm:bg-[radial-gradient(ellipse_46%_40%_at_50%_56%,rgba(22,13,5,0.6),transparent_100%)]"
          style={reduce ? undefined : { opacity: copyOpacity }}
        />
        {/* ---- copy ---- */}
        <motion.div
          className="relative z-10 mx-auto flex h-full max-w-6xl flex-col items-center justify-center px-5 pt-16 text-center"
          style={reduce ? undefined : { opacity: copyOpacity, y: copyY, filter: copyBlur }}
        >
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.7em" }}
            animate={{ opacity: 1, letterSpacing: "0.38em" }}
            transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
            className="eyebrow !text-candle"
          >
            A Hidden Kingdom Awaits
          </motion.p>
          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, scale: 0.94, filter: "blur(12px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 w-full max-w-[920px]"
          >
            <span className="sr-only">Goblintown — Beyond the Ordinary. Beneath the Enchanted.</span>
            <Wordmark tagline className="w-full drop-shadow-[0_8px_40px_rgba(0,0,0,0.9)]" />
          </motion.h1>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.4, delay: 0.8 }} className="mt-8 max-w-2xl">
            <p className="lede text-parchment/90 [text-shadow:0_2px_20px_rgba(0,0,0,0.9)]">
              Beyond the world you know lies a place of ancient magic, mischievous creatures, forgotten treasures and extraordinary adventures.
            </p>
            <p className="mt-4 font-[family-name:var(--font-title)] text-sm tracking-[0.18em] text-parchment/80 uppercase [text-shadow:0_2px_12px_rgba(0,0,0,0.9)]">
              Gather your companions. Choose your wand. Discover what lies beneath Goblintown.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 1.1 }} className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link href={cta.heroPrimary.href} className="btn btn-gold">
              {cta.heroPrimary.label}
            </Link>
            <button type="button" className="btn btn-ghost" onClick={() => setTrailer(true)}>
              <Play className="h-4 w-4" aria-hidden="true" /> Watch the Trailer
            </button>
          </motion.div>
          {isPreOpening && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 1.2 }} className="mt-6 text-sm italic text-parchment/65">
              {cta.statusLine}
            </motion.p>
          )}
        </motion.div>

        {/* ---- location + scroll cue ---- */}
        <motion.div style={reduce ? undefined : { opacity: copyOpacity }} className="absolute inset-x-0 bottom-6 z-10 flex items-end justify-between px-5 lg:px-10">
          <p className="flex items-center gap-2 font-[family-name:var(--font-title)] text-[0.68rem] tracking-[0.28em] text-parchment/80 uppercase">
            <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            Sault Ste. Marie, Ontario, Canada
          </p>
          <a href="#kingdom" className="group hidden flex-col items-center gap-3 sm:flex" aria-label="Scroll to explore">
            <span className="font-[family-name:var(--font-title)] text-[0.62rem] tracking-[0.35em] text-parchment/70 uppercase">Enter</span>
            <span className="relative h-14 w-px overflow-hidden bg-gold/20">
              <span className="scroll-cue-line absolute inset-0 bg-candle" />
            </span>
          </a>
          <span className="hidden w-[240px] sm:block" aria-hidden="true" />
        </motion.div>
      </div>
      <VideoModal open={trailer} onClose={() => setTrailer(false)} video={media.video.trailer} />
    </section>
  );
}
