"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, ChefHat, Mic, Sparkles } from "lucide-react";
import LicenseAttribution from "@/components/license/LicenseAttribution";
import { useLang } from "@/context/LanguageContext";

const TECH_STACK = [
  "Next.js App Router",
  "TypeScript",
  "Tailwind CSS v4",
  "Framer Motion",
  "react-pageflip",
  "Web Speech API",
  "Fuse.js",
  "MCP / OpenAPI",
];

export default function AcercaPage() {
  const { isEn } = useLang();

  return (
    <div className="min-h-screen bg-[#FFF8EA] pt-8 pb-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#C4472D] mb-2">
          {isEn ? "Editorial Colophon" : "Colofón Editorial"}
        </p>
        <h1
          className="text-3xl sm:text-4xl font-extrabold text-[#1F1B16] mb-6"
          style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
        >
          {isEn ? "About Recetario Vivo" : "Acerca de Recetario Vivo"}
        </h1>

        <section className="mb-8 p-6 rounded-2xl bg-white border border-[#EFE2C6] shadow-sm">
          <h2
            className="text-xl font-bold mb-3 text-[#1F1B16]"
            style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
          >
            {isEn ? "What is this project?" : "¿Qué es este proyecto?"}
          </h2>
          <div
            className="space-y-3 text-[#1F1B16]/80 leading-relaxed"
            style={{ fontFamily: "var(--font-lora), Lora, serif" }}
          >
            {isEn ? (
              <>
                <p>
                  Recetario Vivo transforms an open-license cookbook into a
                  living culinary interface: animated flipbook spreads,
                  hands-free voice guidance with live kitchen timers, smart
                  pantry matching, and bilingual Spanish/English recipes.
                </p>
                <p>
                  This flagship edition is adapted from{" "}
                  <strong className="text-[#1F1B16]">
                    Good and Cheap: Eat Well on $4/Day
                  </strong>{" "}
                  by Leanne Brown — proving that nourishing, joyful cooking does
                  not require a large budget.
                </p>
              </>
            ) : (
              <>
                <p>
                  Recetario Vivo transforma un libro de cocina de licencia
                  abierta en una experiencia interactiva: páginas animadas tipo
                  flipbook, recetas guiadas por voz con temporizador en vivo,
                  rescate de despensa y soporte bilingüe español/inglés.
                </p>
                <p>
                  Esta edición está basada en{" "}
                  <strong className="text-[#1F1B16]">
                    Good and Cheap: Eat Well on $4/Day
                  </strong>{" "}
                  de Leanne Brown, demostrando que comer bien, nutritivo y
                  delicioso no tiene por qué ser caro.
                </p>
              </>
            )}
          </div>
        </section>

        {/* KUPURI Media Studio Credit */}
        <section className="mb-8 p-6 rounded-2xl bg-[#1F1B16] text-[#FFF8EA]">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#E9B949] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            {isEn ? "Studio Edition" : "Edición de Estudio"}
          </div>
          <h2
            className="text-xl font-bold mb-2 text-[#FFF8EA]"
            style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
          >
            {isEn
              ? "Designed & Engineered by KUPURI Media"
              : "Diseñado y Desarrollado por KUPURI Media"}
          </h2>
          <p
            className="text-sm text-white/75 leading-relaxed mb-5"
            style={{ fontFamily: "var(--font-lora), Lora, serif" }}
          >
            {isEn
              ? "Crafted as a flagship interactive culinary & AI voice showcase — zero ads, zero paywalls, open-source architecture with ChatGPT & Claude MCP endpoints."
              : "Construido como pieza insignia de diseño editorial culinario y voz IA — sin anuncios ni muros de pago, con arquitectura abierta y endpoints MCP para ChatGPT y Claude."}
          </p>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/recetas"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C4472D] text-white text-xs font-bold hover:bg-[#a83b26] transition-colors no-underline"
            >
              <ChefHat size={14} />
              {isEn ? "Explore recipes" : "Explorar recetas"}
              <ArrowRight size={13} />
            </Link>
            <Link
              href="/libro"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 text-white text-xs font-semibold hover:bg-white/20 transition-colors no-underline"
            >
              <BookOpen size={14} />
              {isEn ? "Open flipbook" : "Abrir flipbook"}
            </Link>
            <Link
              href="/voz"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 text-white text-xs font-semibold hover:bg-white/20 transition-colors no-underline"
            >
              <Mic size={14} />
              {isEn ? "Voice assistant" : "Asistente de voz"}
            </Link>
          </div>
        </section>

        <section className="mb-8">
          <h2
            className="text-xl font-bold mb-3 text-[#1F1B16]"
            style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
          >
            {isEn ? "About the Budget" : "Sobre el presupuesto"}
          </h2>
          <div className="p-4 rounded-xl bg-[#F8F1E4] border border-[#EFE2C6]">
            <p className="text-sm text-[#1F1B16]/80 leading-relaxed">
              {isEn ? (
                <>
                  The original book is built around{" "}
                  <strong>US$4 per day</strong> (approximately $70 MXN at the
                  17.6139 MXN/USD reference rate). Both currencies are displayed
                  for educational reference; real market prices vary by city and
                  season.
                </>
              ) : (
                <>
                  El presupuesto original del libro es de{" "}
                  <strong>US$4 al día</strong> (aproximadamente $70 pesos
                  mexicanos al tipo de cambio de referencia de 17.6139 MXN/USD).
                  Los precios reales varían por ciudad, temporada y año.
                </>
              )}
            </p>
          </div>
        </section>

        <section className="mb-8">
          <h2
            className="text-xl font-bold mb-3 text-[#1F1B16]"
            style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
          >
            {isEn ? "License & Attribution" : "Licencia y Atribución"}
          </h2>
          <div className="p-5 rounded-2xl bg-white border border-[#EFE2C6]">
            <LicenseAttribution size="full" />
          </div>
        </section>

        <section>
          <h2
            className="text-xl font-bold mb-3 text-[#1F1B16]"
            style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
          >
            {isEn ? "Technology Stack" : "Tecnología"}
          </h2>
          <div className="flex flex-wrap gap-2">
            {TECH_STACK.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-full text-xs font-semibold bg-white border border-[#EFE2C6] text-[#1F1B16]/80"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
