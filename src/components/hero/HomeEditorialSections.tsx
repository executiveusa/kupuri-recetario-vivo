"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Mic,
  Leaf,
  ShoppingBasket,
  Sparkles,
} from "lucide-react";
import { sampleRecipes } from "@/data/recipes";
import RecipeCard from "@/components/recipe/RecipeCard";
import { useLang } from "@/context/LanguageContext";

const FEATURED_SLUGS = [
  "tomato-scrambled-eggs",
  "mexican-street-corn",
  "corn-soup",
  "cauliflower-tacos",
  "dal",
  "banana-pancakes",
];

export default function HomeEditorialSections() {
  const { isEn } = useLang();

  const featuredRecipes = FEATURED_SLUGS.map((slug) =>
    sampleRecipes.find((r) => r.slug === slug)
  ).filter((r): r is (typeof sampleRecipes)[number] => Boolean(r));

  const waysToCook = [
    {
      href: "/libro",
      icon: BookOpen,
      accent: "#7A2E22",
      eyebrowEs: "Edición animada",
      eyebrowEn: "Animated edition",
      titleEs: "Flipbook Interactivo",
      titleEn: "Interactive Flipbook",
      descEs:
        "Hojéalo como un libro impreso con salto por capítulos y acceso directo al modo cocinar.",
      descEn:
        "Browse spreads like a printed cookbook with chapter jumps and one-tap cook mode.",
      ctaEs: "Abrir libro",
      ctaEn: "Open book",
    },
    {
      href: "/voz",
      icon: Mic,
      accent: "#C4472D",
      eyebrowEs: "Manos libres",
      eyebrowEn: "Hands-free",
      titleEs: "Asistente de Voz + Temporizador",
      titleEn: "Voice Assistant + Live Timer",
      descEs:
        "Busca recetas, escucha ingredientes o pasos en voz alta e inicia temporizadores en vivo.",
      descEn:
        "Search recipes, hear ingredients and steps read aloud, and run live kitchen timers.",
      ctaEs: "Probar voz",
      ctaEn: "Launch voice",
    },
    {
      href: "/ingredientes",
      icon: Leaf,
      accent: "#5E7C47",
      eyebrowEs: "Cero desperdicio",
      eyebrowEn: "Zero waste",
      titleEs: "Rescate de Despensa",
      titleEn: "Pantry Rescue",
      descEs:
        "Selecciona los ingredientes que ya tienes en casa y descubre qué cocinar hoy mismo.",
      descEn:
        "Pick ingredients already in your kitchen and find matching recipes in one click.",
      ctaEs: "Rescatar ingredientes",
      ctaEn: "Match ingredients",
    },
    {
      href: "/despensa",
      icon: ShoppingBasket,
      accent: "#B8841E",
      eyebrowEs: "$70 MXN / US$4 al día",
      eyebrowEn: "$4 USD / $70 MXN a day",
      titleEs: "Despensa Inteligente",
      titleEn: "Smart Pantry Checklist",
      descEs:
        "Lista interactiva de básicos económicos para armar una cocina mexicana rendidora.",
      descEn:
        "Interactive staple checklist to stock a high-value, budget-friendly Mexican pantry.",
      ctaEs: "Armar despensa",
      ctaEn: "Stock pantry",
    },
  ];

  return (
    <div className="bg-[#FFF8EA] text-[#1F1B16]">
      {/* 1. Featured Recipes Gallery */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#C4472D] mb-2">
              {isEn ? "Curated Kitchen" : "Selección Editorial"}
            </p>
            <h2
              className="text-3xl sm:text-4xl font-extrabold text-[#1F1B16] tracking-tight"
              style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
            >
              {isEn ? "Featured Recipes" : "Recetas destacadas"}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#1F1B16]/65 max-w-xl">
              {isEn
                ? "Everyday dishes photographed on volcanic stone, costed per serving in USD and MXN."
                : "Platillos cotidianos con costo real por porción, listos para cocinar paso a paso."}
            </p>
          </div>
          <Link
            href="/recetas"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#C4472D] hover:text-[#7A2E22] transition-colors no-underline shrink-0"
            style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
          >
            {isEn ? "View all 12 recipes" : "Ver las 12 recetas"}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredRecipes.map((recipe) => (
            <RecipeCard key={recipe.slug} recipe={recipe} />
          ))}
        </div>
      </section>

      {/* 2. Four Ways to Cook */}
      <section className="bg-[#F8F1E4] border-y border-[#EFE2C6] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#5E7C47] mb-2">
              {isEn ? "Interactive Cookbook Engine" : "Motor de Cocina Interactiva"}
            </p>
            <h2
              className="text-3xl sm:text-4xl font-extrabold text-[#1F1B16] tracking-tight"
              style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
            >
              {isEn ? "Four Ways to Cook" : "Cuatro formas de cocinar"}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#1F1B16]/65">
              {isEn
                ? "Move seamlessly between print-inspired spreads, hands-free voice guidance, and smart pantry tools."
                : "Cambia sin fricción entre el libro animado, la guía por voz y herramientas prácticas de despensa."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {waysToCook.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.href}
                  href={card.href}
                  className="group flex flex-col rounded-2xl bg-white border border-[#EFE2C6] p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 no-underline"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 text-white shadow-sm"
                    style={{ backgroundColor: card.accent }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#1F1B16]/45 mb-1">
                    {isEn ? card.eyebrowEn : card.eyebrowEs}
                  </span>
                  <h3
                    className="text-lg font-bold text-[#1F1B16] group-hover:text-[#C4472D] transition-colors mb-2"
                    style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
                  >
                    {isEn ? card.titleEn : card.titleEs}
                  </h3>
                  <p className="text-sm text-[#1F1B16]/65 leading-relaxed flex-1">
                    {isEn ? card.descEn : card.descEs}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#C4472D] group-hover:gap-2.5 transition-all">
                    {isEn ? card.ctaEn : card.ctaEs}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Editorial Colophon Band */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="rounded-3xl bg-[#1F1B16] text-[#FFF8EA] p-8 sm:p-12 relative overflow-hidden">
          <div
            className="pointer-events-none absolute -right-16 -top-16 w-64 h-64 rounded-full opacity-15 blur-3xl"
            style={{ backgroundColor: "#E9B949" }}
            aria-hidden="true"
          />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E9B949]/30 bg-[#E9B949]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#E9B949] mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                {isEn ? "Open-Source Culinary Edition" : "Edición Culinaria de Código Abierto"}
              </div>
              <h2
                className="text-2xl sm:text-3xl font-bold text-[#FFF8EA] mb-3"
                style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
              >
                {isEn
                  ? "Good and Cheap, reimagined for the Mexican kitchen"
                  : "Good and Cheap, reimaginado para la cocina mexicana"}
              </h2>
              <p
                className="text-sm sm:text-base text-white/75 leading-relaxed"
                style={{ fontFamily: "var(--font-lora), Lora, serif" }}
              >
                {isEn
                  ? "Adapted from Leanne Brown’s open-license classic under CC BY-NC-SA 4.0. Built by KUPURI Media with zero ads, zero paywalls, and full bilingual voice & MCP support."
                  : "Adaptado del clásico de licencia abierta de Leanne Brown bajo CC BY-NC-SA 4.0. Construido por KUPURI Media sin anuncios ni suscripciones, con soporte bilingüe, voz y MCP."}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0">
              <Link
                href="/acerca"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#E9B949] text-[#1F1B16] font-bold text-sm hover:bg-[#f0c866] transition-colors no-underline"
                style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
              >
                {isEn ? "Read the colophon" : "Conocer el proyecto"}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/tecnicas"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-white/20 text-white/85 text-sm font-medium hover:bg-white/10 transition-colors no-underline"
                style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
              >
                {isEn ? "Explore techniques" : "Explorar técnicas"}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
