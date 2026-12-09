"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import { getFeaturedRecipes } from "@/data/recipes";
import { useLang } from "@/context/LanguageContext";
import HeroStatusChips from "./HeroStatusChips";
import HeroVoiceDock from "./HeroVoiceDock";

export default function AwwwardsCookbookHero() {
  const featured = getFeaturedRecipes();
  const prefersReduced = useReducedMotion();
  const { isEn } = useLang();

  const fadeUp = (delay: number) =>
    prefersReduced
      ? { initial: { opacity: 1 }, animate: { opacity: 1 } }
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.7,
            delay,
            ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
          },
        };

  return (
    <section
      className="relative min-h-[calc(100vh-3.5rem)] w-full bg-[#050505] overflow-hidden"
      aria-label={
        isEn
          ? "Recetario Vivo: Eat Well on $4 a Day"
          : "Recetario Vivo: Come Bien con 70 Pesos al Día"
      }
    >
      {/* Awwwards Editorial Backdrop: La Mesa Viva */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <motion.img
          src="/media/hero-mesa-viva.webp"
          alt={
            isEn
              ? "Mole negro, blue corn quesadillas, avocado, and green salsa on volcanic stone"
              : "Mole negro, quesadillas de maíz azul, aguacate y salsa verde sobre piedra volcánica"
          }
          width={1376}
          height={768}
          initial={prefersReduced ? { scale: 1, opacity: 0.94 } : { scale: 1.04, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.94 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full object-cover object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/82 via-45% to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/35" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20 min-h-[calc(100vh-3.5rem)] flex flex-col">
        {/* Main content area — unobstructed food photography on the right */}
        <div className="flex-1 flex flex-col lg:flex-row items-center gap-8 lg:gap-12 xl:gap-16">
          {/* ===== LEFT: Text Content ===== */}
          <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left max-w-2xl lg:max-w-xl">
            {/* Eyebrow + AI Plugin Readiness */}
            <motion.div
              {...fadeUp(0.1)}
              className="mb-4 md:mb-6 flex flex-wrap items-center justify-center lg:justify-start gap-2.5"
            >
              <span className="text-[#E9B949] text-xs sm:text-sm font-[Lato] font-semibold uppercase tracking-[0.2em]">
                {isEn ? "Recetario Vivo presents" : "Recetario Vivo presenta"}
              </span>
              <span className="rounded-full border border-white/15 bg-black/45 px-2.5 py-0.5 text-[11px] font-medium tracking-wider text-white/85 backdrop-blur-md">
                ChatGPT &amp; Claude MCP Ready
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              {...fadeUp(0.2)}
              className={cn(
                "font-[Raleway] font-extrabold tracking-tight text-[#FFF8EA]",
                "text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl",
                "leading-[1.05] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]"
              )}
            >
              {isEn ? (
                <>
                  Eat Well on <span className="text-[#E9B949]">$4</span> a Day
                </>
              ) : (
                <>
                  Come Bien con{" "}
                  <span className="text-[#E9B949]">70 Pesos</span> al D&iacute;a
                </>
              )}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              {...fadeUp(0.35)}
              className={cn(
                "mt-5 md:mt-7 text-white/80 font-[Lato] leading-relaxed",
                "text-sm sm:text-base md:text-lg max-w-lg"
              )}
            >
              {isEn
                ? "Turn an open-license cookbook into a living culinary experience: animated flipbook pages, step-by-step recipes, and a hands-free voice assistant."
                : "Convierte un libro de cocina en una experiencia interactiva: páginas animadas, recetas mexicanas guiadas y una voz que cocina contigo."}
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              {...fadeUp(0.5)}
              className="mt-7 md:mt-9 flex flex-col sm:flex-row items-center gap-3 sm:gap-4"
            >
              <Link
                href="/recetas"
                className={cn(
                  "inline-flex items-center gap-2 px-7 py-3.5 rounded-full",
                  "bg-[#C4472D] text-white font-[Raleway] font-bold text-sm",
                  "hover:bg-[#A83B26] active:bg-[#7A2E22]",
                  "transition-colors duration-200",
                  "focus-visible:ring-2 focus-visible:ring-[#E9B949] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]",
                  "shadow-lg shadow-[#C4472D]/30"
                )}
              >
                {isEn ? "Explore recipes" : "Explorar recetas"}
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/voz"
                className={cn(
                  "inline-flex items-center gap-2 px-7 py-3.5 rounded-full",
                  "border border-white/25 bg-black/40 backdrop-blur-sm text-white font-[Raleway] font-bold text-sm",
                  "hover:bg-white/15 hover:border-white/40",
                  "transition-colors duration-200",
                  "focus-visible:ring-2 focus-visible:ring-[#E9B949] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
                )}
              >
                {isEn ? "Cook by voice" : "Cocinar con voz"}
              </Link>
            </motion.div>

            {/* Featured Recipe Quick Pills + Flipbook link */}
            <motion.div
              {...fadeUp(0.6)}
              className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-2"
            >
              {featured.slice(0, 4).map((recipe) => (
                <Link
                  key={recipe.slug}
                  href={`/recetas/${recipe.slug}`}
                  className="rounded-full border border-white/15 bg-black/50 px-3.5 py-1.5 text-xs font-[Lato] text-white/85 backdrop-blur-md transition-colors hover:border-[#E9B949]/60 hover:text-[#FFF8EA]"
                >
                  {isEn ? recipe.titleEn : recipe.hero.shortTitleEsMx}
                </Link>
              ))}
              <Link
                href="/libro"
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3.5 py-1.5 text-white/70 text-xs font-[Lato]",
                  "hover:text-white transition-colors duration-200"
                )}
              >
                <BookOpen className="w-3.5 h-3.5" />
                {isEn ? "Open flipbook" : "Abrir flipbook"}
              </Link>
            </motion.div>
          </div>

          {/* ===== RIGHT: Open Editorial Frame for Full-Bleed Food Photography ===== */}
          <div className="hidden lg:block flex-1" aria-hidden="true" />
        </div>

        {/* ===== BOTTOM: Status Chips + Voice Dock ===== */}
        <div className="mt-auto pt-10 md:pt-14 flex flex-col items-center gap-5">
          <motion.div {...fadeUp(0.8)}>
            <HeroStatusChips />
          </motion.div>

          <HeroVoiceDock />
        </div>
      </div>
    </section>
  );
}
