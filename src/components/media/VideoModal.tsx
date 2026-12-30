"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import type { MediaVideo } from "@/config/media";

/**
 * Accessible cinematic video modal: focus is trapped, Escape closes, focus returns to the trigger,
 * audio never autoplays. With no video configured it shows an honest "in production" card.
 */
export function VideoModal({ open, onClose, video }: { open: boolean; onClose: () => void; video: MediaVideo }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => dialogRef.current?.querySelector<HTMLElement>("button, video, a")?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && dialogRef.current) {
        const els = [...dialogRef.current.querySelectorAll<HTMLElement>("button, a, video, [tabindex]:not([tabindex='-1'])")];
        if (!els.length) return;
        const first = els[0], last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      returnFocus.current?.focus();
    };
  }, [open, onClose]);

  if (typeof document === "undefined") return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={video.title}
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="frame relative w-full max-w-6xl bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" onClick={onClose} className="absolute -top-12 right-0 flex items-center gap-2 p-2 text-parchment hover:text-candle" aria-label="Close video">
              <span className="font-[family-name:var(--font-title)] text-xs tracking-[0.3em] uppercase">Close</span>
              <X className="h-6 w-6" />
            </button>
            <div className="relative aspect-video">
              {video.src ? (
                <video className="h-full w-full" controls playsInline poster={video.poster} preload="metadata">
                  <source src={video.src} type="video/mp4" />
                  {video.captions && <track kind="captions" src={video.captions} srcLang="en" label="English" default />}
                  Your browser does not support embedded video.
                </video>
              ) : (
                <>
                  <Image src={video.poster} alt="" fill unoptimized className="object-cover opacity-60" sizes="100vw" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 p-6 text-center">
                    <p className="eyebrow !text-candle">In production</p>
                    <p className="title gold-foil mt-4 text-3xl sm:text-5xl">{video.title}</p>
                    <p className="lede mt-4 max-w-xl text-parchment/85">This film is still being made. Join the Adventurer&rsquo;s Guild to see it first.</p>
                    <Link href="/join" className="btn btn-gold mt-8" onClick={onClose}>
                      Join the Guild
                    </Link>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
