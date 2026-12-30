"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, X } from "lucide-react";
import { mainNav } from "@/config/navigation";
import { cta, isPreOpening } from "@/config/site";
import { Crest, Wordmark } from "@/components/brand/Brand";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close menus on navigation (render-time state adjustment, no effect needed)
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMobile(false);
    setOpen(null);
  }

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        if (mobile) {
          setMobile(false);
          menuBtn.current?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobile]);

  const solid = scrolled || mobile;
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background,box-shadow,backdrop-filter] duration-700 ${
        solid ? "bg-midnight/95 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] backdrop-blur-md" : "bg-gradient-to-b from-black/70 via-black/25 to-transparent"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-gold focus:px-4 focus:py-2 focus:text-midnight">
        Skip to content
      </a>
      <div className={`mx-auto flex max-w-[1500px] items-center justify-between gap-6 px-5 transition-[height] duration-500 lg:px-10 ${solid ? "h-[72px]" : "h-[92px]"}`}>
        <Link href="/" className="group flex items-center gap-3" aria-label="Goblintown home">
          <Crest className="h-10 w-10 transition-transform duration-700 group-hover:rotate-[22deg]" />
          <Wordmark className="h-7 w-auto sm:h-9 xl:h-7 2xl:h-9" />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => (
              <li
                key={item.href}
                className="relative"
                onMouseEnter={() => {
                  clearTimeout(closeTimer.current);
                  setOpen(item.children ? item.label : null);
                }}
                onMouseLeave={() => {
                  closeTimer.current = setTimeout(() => setOpen(null), 160);
                }}
              >
                <div className="flex items-center">
                  <Link
                    href={item.href}
                    className={`relative whitespace-nowrap px-2.5 py-2 font-[family-name:var(--font-title)] text-[0.68rem] tracking-[0.14em] uppercase 2xl:px-3 2xl:text-[0.72rem] 2xl:tracking-[0.2em] transition-colors hover:text-candle ${
                      active(item.href) ? "text-candle" : "text-parchment/90"
                    }`}
                    aria-current={active(item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <button
                      type="button"
                      className="-ml-2 p-1 text-gold/80 hover:text-candle"
                      aria-expanded={open === item.label}
                      aria-controls={`menu-${item.href}`}
                      aria-label={`${item.label} submenu`}
                      onClick={() => setOpen(open === item.label ? null : item.label)}
                    >
                      <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open === item.label ? "rotate-180" : ""}`} />
                    </button>
                  )}
                </div>
                <AnimatePresence>
                  {item.children && open === item.label && (
                    <motion.div
                      id={`menu-${item.href}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.25 }}
                      className="absolute left-1/2 top-full w-[320px] -translate-x-1/2 pt-3"
                    >
                      <ul className="frame surface-stone p-3">
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} className="group block px-4 py-3 transition-colors hover:bg-gold/10" onClick={() => setOpen(null)}>
                              <span className="block font-[family-name:var(--font-title)] text-[0.78rem] tracking-[0.16em] text-parchment uppercase group-hover:text-candle">
                                {c.label}
                              </span>
                              {c.description && <span className="mt-0.5 block text-[0.95rem] italic leading-snug text-parchment/60">{c.description}</span>}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link href={cta.primary.href} className="btn btn-gold hidden !px-5 !py-3 sm:inline-flex">
            {cta.primary.label}
          </Link>
          <button
            ref={menuBtn}
            type="button"
            className="p-2 text-gold xl:hidden"
            aria-expanded={mobile}
            aria-controls="mobile-menu"
            aria-label={mobile ? "Close menu" : "Open menu"}
            onClick={() => setMobile(!mobile)}
          >
            {mobile ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobile && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="surface-forest fixed inset-x-0 bottom-0 top-[72px] overflow-y-auto px-6 pb-16 pt-6 xl:hidden"
          >
            <ul className="mx-auto max-w-lg divide-y divide-gold/15">
              {mainNav.map((item, i) => (
                <motion.li key={item.href} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }} className="py-4">
                  <Link href={item.href} className="title text-2xl text-parchment">
                    {item.label}
                  </Link>
                  {item.children && (
                    <ul className="mt-2 grid gap-1 pl-1">
                      {item.children
                        .filter((c) => c.href !== item.href)
                        .map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} className="block py-1.5 text-lg italic text-parchment/70 hover:text-candle">
                              {c.label}
                            </Link>
                          </li>
                        ))}
                    </ul>
                  )}
                </motion.li>
              ))}
            </ul>
            <div className="mx-auto mt-8 grid max-w-lg gap-3">
              <Link href={cta.primary.href} className="btn btn-gold w-full">
                {cta.primary.label}
              </Link>
              {isPreOpening && <p className="text-center text-sm italic text-parchment/60">Opening date to be announced</p>}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
