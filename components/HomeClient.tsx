"use client";

import Image from "next/image";
import { useEffect, useState, useRef } from "react";
import ScrollSequence from "@/components/ScrollSequence";
import LogoCarousel from "@/components/LogoCarousel";
import ProjectMap from "@/components/ProjectMap";
import { ProjectItem } from "@/data/projects";

const ECOSYSTEM_LINKS = [
  { name: "Voidverse", href: "https://voidverse.me" },
  { name: "Yumie", href: "https://yumie.me" },
  { name: "VoidAnime", href: "https://github.com/voidbornfr/VoidAnime-Desktop" },
  { name: "Voidloop", href: "https://github.com/voidbornfr/voidloop-global" },
  { name: "Mugen Code", href: "https://mugen-code-rho.vercel.app/" },
  { name: "Bimzi", href: "https://bimzi.vercel.app" },
  { name: "Bimzi Cloth", href: "https://bimzi.live" },
  { name: "JimJam", href: "https://jimjam-birthday.vercel.app/" },
  { name: "Voidcrafts", href: "https://voidcrafts.space" },
  { name: "Void-Files", href: "https://github.com/voidbornfr/void-files" },
  { name: "VoidDrops", href: "https://github.com/voidbornfr" },
];

export default function HomeClient({ projects }: { projects: ProjectItem[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const bgParallaxRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const rafIdRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    setIsMobile(mq.matches);
  }, []);

  // Global scroll progress hairline
  useEffect(() => {
    let scrollRaf: number | null = null;
    const updateScrollProgress = () => {
      scrollRaf = null;
      const bar = progressBarRef.current;
      if (!bar) return;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0;
      bar.style.transform = `scaleX(${pct})`;
    };

    const onScroll = () => {
      if (scrollRaf === null) {
        scrollRaf = requestAnimationFrame(updateScrollProgress);
      }
    };

    updateScrollProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (scrollRaf !== null) cancelAnimationFrame(scrollRaf);
    };
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
      rafIdRef.current = requestAnimationFrame(() => {
        setMousePos({ x, y });
        if (bgParallaxRef.current && rect.width > 0 && rect.height > 0) {
          const nx = (x / rect.width - 0.5) * -14;
          const ny = (y / rect.height - 0.5) * -10;
          bgParallaxRef.current.style.transform = `translate3d(${nx.toFixed(1)}px, ${ny.toFixed(1)}px, 0) scale(1.03)`;
        }
        rafIdRef.current = null;
      });
    };

    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => {
      setIsHovering(false);
      if (bgParallaxRef.current) {
        bgParallaxRef.current.style.transform = "translate3d(0px, 0px, 0) scale(1.02)";
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("mousemove", handleMouseMove);
      container.addEventListener("mouseenter", handleMouseEnter);
      container.addEventListener("mouseleave", handleMouseLeave);
    }

    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      if (container) {
        container.removeEventListener("mousemove", handleMouseMove);
        container.removeEventListener("mouseenter", handleMouseEnter);
        container.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, [isMobile]);

  return (
    <main className="relative bg-black">
      {/* Global top scroll progress hairline */}
      <div className="fixed top-0 left-0 right-0 h-[1.5px] z-[70] pointer-events-none bg-white/[0.04]">
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-gradient-to-r from-zinc-500 via-white to-white shadow-[0_0_10px_rgba(255,255,255,0.65)] transition-transform duration-75 ease-out"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* Subtle cinema film grain */}
      <div className="fixed inset-0 pointer-events-none z-[60] void-grain" aria-hidden="true" />

      <div
        ref={containerRef}
        className="relative min-h-screen bg-black text-white font-sans overflow-hidden"
      >
        {/* Background Base Image with subtle mouse parallax */}
        <div
          ref={bgParallaxRef}
          className="absolute inset-0 z-0 transition-transform duration-700 ease-out will-change-transform"
          style={{ transform: "scale(1.02)" }}
        >
          <Image
            src="/BG_IMAGE_1.png"
            alt="Base Background"
            fill
            priority
            className="object-cover object-center opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/92 via-black/45 to-black/25 z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40 z-10" />
        </div>

        {/* Reveal Layer — desktop only */}
        {!isMobile && (
          <div
            className="absolute inset-0 z-10 pointer-events-none transition-opacity duration-500 ease-out"
            style={{
              opacity: isHovering ? 1 : 0,
              maskImage: `radial-gradient(270px circle at ${mousePos.x}px ${mousePos.y}px, black 28%, transparent 100%)`,
              WebkitMaskImage: `radial-gradient(270px circle at ${mousePos.x}px ${mousePos.y}px, black 28%, transparent 100%)`,
            }}
          >
            <Image
              src="/BG_IMAGE_2.png"
              alt="Reveal Background"
              fill
              priority
              className="object-cover object-center scale-[1.02]"
            />
          </div>
        )}

        {/* Static gradient overlay for mobile */}
        {isMobile && (
          <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-br from-white/5 via-transparent to-white/[0.03]" />
        )}

        {/* Content wrapper */}
        <div className="relative z-20 flex flex-col min-h-screen px-6 sm:px-8 md:px-16 lg:px-24">
          {/* Navbar */}
          <nav className="flex items-center justify-between py-6 md:py-10 hero-reveal" style={{ animationDelay: "40ms" }}>
            <a href="#" className="flex items-center group transition-opacity hover:opacity-95">
              <Image
                src="/logo.png"
                alt="VOID Logo"
                width={40}
                height={40}
                priority
                className="w-9 h-9 md:w-12 md:h-12 object-contain drop-shadow-[0_0_12px_rgba(255,255,255,0.28)] group-hover:scale-105 group-hover:drop-shadow-[0_0_18px_rgba(255,255,255,0.45)] transition-all duration-300"
              />
            </a>

            <div className="flex items-center gap-8 text-xs tracking-widest uppercase font-medium">
              <a href="#ecosystem" className="hidden sm:block text-gray-400 hover:text-white transition-colors nav-link-underline">
                Projects
              </a>
              <a href="#ecosystem" className="hidden sm:block text-gray-400 hover:text-white transition-colors nav-link-underline">
                Ecosystem
              </a>
              <a
                href="https://github.com/voidbornfr"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:block text-white hover:text-gray-300 transition-colors nav-link-underline"
              >
                GitHub
              </a>

              {/* Hamburger button — mobile only */}
              <button
                onClick={() => setMenuOpen((v) => !v)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                className="sm:hidden flex flex-col justify-center items-center w-11 h-11 gap-[5px] focus:outline-none"
              >
                <span
                  className={`block w-6 h-[1.5px] bg-white transition-transform duration-300 origin-center ${menuOpen ? "rotate-45 translate-y-[6.5px]" : ""}`}
                />
                <span
                  className={`block w-6 h-[1.5px] bg-white transition-opacity duration-300 ${menuOpen ? "opacity-0" : ""}`}
                />
                <span
                  className={`block w-6 h-[1.5px] bg-white transition-transform duration-300 origin-center ${menuOpen ? "-rotate-45 -translate-y-[6.5px]" : ""}`}
                />
              </button>
            </div>
          </nav>

          {/* Mobile menu overlay */}
          <div
            className={`sm:hidden absolute left-0 right-0 z-50 bg-black/95 backdrop-blur-2xl border-b border-white/10 transition-all duration-300 ease-in-out overflow-hidden ${menuOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"}`}
            style={{ top: "72px" }}
          >
            <div className="flex flex-col px-8 py-4 gap-1 text-xs tracking-widest uppercase font-medium">
              <a
                href="#ecosystem"
                onClick={() => setMenuOpen(false)}
                className="py-3 text-gray-300 hover:text-white transition-colors border-b border-white/5"
              >
                Projects
              </a>
              <a
                href="#ecosystem"
                onClick={() => setMenuOpen(false)}
                className="py-3 text-gray-300 hover:text-white transition-colors border-b border-white/5"
              >
                Ecosystem
              </a>
              <a
                href="https://github.com/voidbornfr"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="py-3 text-white hover:text-gray-300 transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>

          {/* Main Hero Section - Clean & Minimal with Staggered Reveal */}
          <section className="flex-1 flex flex-col justify-center max-w-2xl mt-10 lg:mt-0 relative">
            <div className="hero-reveal inline-flex items-center gap-2.5 mb-6" style={{ animationDelay: "120ms" }}>
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-60" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white" />
              </span>
              <p className="text-[11px] uppercase tracking-[0.32em] text-zinc-400 font-mono">
                System // 01
              </p>
            </div>

            <h1
              className="hero-reveal text-4xl sm:text-5xl md:text-6xl font-light leading-[1.1] tracking-tight mb-8"
              style={{ animationDelay: "220ms" }}
            >
              Engineered in the{" "}
              <span className="font-medium text-white drop-shadow-[0_0_24px_rgba(255,255,255,0.22)]">
                shadows.
              </span>
              <br />
              Driven by{" "}
              <span className="font-medium text-white drop-shadow-[0_0_24px_rgba(255,255,255,0.22)]">
                code.
              </span>
            </h1>

            <p
              className="hero-reveal text-sm md:text-base text-zinc-400 max-w-md leading-relaxed mb-12 font-light"
              style={{ animationDelay: "340ms" }}
            >
              Crafting minimal, high-performance systems and custom digital platforms.
            </p>

            <div className="hero-reveal flex items-center gap-8" style={{ animationDelay: "460ms" }}>
              <a
                href="#ecosystem"
                className="group inline-flex items-center gap-6 text-xs tracking-widest uppercase font-medium text-zinc-200 hover:text-white transition-colors"
              >
                <span className="w-10 h-[1.5px] bg-white/80 group-hover:w-16 group-hover:bg-white group-hover:shadow-[0_0_12px_rgba(255,255,255,0.7)] transition-all duration-300" />
                <span>Explore Ecosystem</span>
              </a>
            </div>
          </section>

          {/* Subtle scroll indicator on bottom right (desktop) */}
          <div className="hidden md:flex items-center gap-3 self-end mb-4 opacity-50 hero-reveal" style={{ animationDelay: "600ms" }}>
            <span className="text-[9px] font-mono uppercase tracking-[0.35em] text-zinc-400">
              Scroll
            </span>
            <div className="relative w-12 h-[1px] bg-white/20 overflow-hidden">
              <div className="absolute inset-y-0 w-5 bg-white beam-travel" />
            </div>
          </div>

          {/* Ecosystem Strip - Minimal */}
          <div
            className="hero-reveal py-8 md:py-10 mt-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-t border-white/[0.07]"
            style={{ animationDelay: "540ms" }}
          >
            <p className="text-[10px] font-mono tracking-[0.28em] text-zinc-500 uppercase flex-shrink-0">
              Ecosystem
            </p>
            <div className="flex overflow-x-auto md:flex-wrap items-center gap-x-7 gap-y-3 w-full md:w-auto pb-1 md:pb-0">
              {ECOSYSTEM_LINKS.map((brand, i) => (
                <a
                  key={i}
                  href={brand.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-zinc-400 font-medium hover:text-white transition-all duration-300 cursor-pointer flex-shrink-0 hover:-translate-y-0.5"
                >
                  <span className="w-1 h-1 rounded-full bg-white/25 group-hover:bg-white group-hover:shadow-[0_0_8px_rgba(255,255,255,0.8)] transition-all duration-300" />
                  <span>{brand.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <LogoCarousel />
      <ScrollSequence />
      <ProjectMap projects={projects} />
    </main>
  );
}
