"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ChefHat, ArrowRight, Mic } from "lucide-react";
import { sampleRecipes, getRecipeBySlug } from "@/data/recipes";
import { getRecipeImage } from "@/lib/media";
import { formatPerServing } from "@/lib/currency";
import { useLang } from "@/context/LanguageContext";
import type { Recipe } from "@/lib/types";

const VoiceCookAssistant = dynamic(
  () => import("@/components/voice/VoiceCookAssistant"),
  { ssr: false }
);

function VozWorkspace() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { lang, isEn } = useLang();

  const recetaParam = searchParams.get("receta");
  const initialRecipe =
    (recetaParam ? getRecipeBySlug(recetaParam) : undefined) ?? sampleRecipes[0];
  const [activeRecipe, setActiveRecipe] = useState<Recipe>(initialRecipe);

  useEffect(() => {
    if (recetaParam) {
      const found = getRecipeBySlug(recetaParam);
      if (found) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setActiveRecipe(found);
      }
    }
  }, [recetaParam]);

  const activeTitle = isEn ? activeRecipe.titleEn : activeRecipe.titleEsMx;
  const activePrice = formatPerServing(activeRecipe, lang);

  const commandList = isEn
    ? [
        { cmd: "Search lentils", desc: "Search recipes by dish or ingredient" },
        { cmd: "Read recipe", desc: "Read the active recipe overview aloud" },
        { cmd: "Read ingredients", desc: "Speak the full ingredient list" },
        { cmd: "Read steps", desc: "Read every preparation step" },
        { cmd: "Step 2", desc: "Jump directly to a specific step" },
        { cmd: "Timer 5 minutes", desc: "Start a live countdown kitchen timer" },
        { cmd: "How much does it cost?", desc: "Hear total & per-serving cost" },
        { cmd: "Tips", desc: "Hear budget & technique tips" },
        { cmd: "Cook mode", desc: "Open the active recipe in Cook Mode" },
      ]
    : [
        { cmd: "Buscar lentejas", desc: "Buscar recetas por nombre o ingrediente" },
        { cmd: "Leer la receta", desc: "Escuchar el resumen de la receta activa" },
        { cmd: "Léeme los ingredientes", desc: "Escuchar todos los ingredientes" },
        { cmd: "Léeme los pasos", desc: "Escuchar los pasos de preparación" },
        { cmd: "Paso 2", desc: "Ir directamente a un paso específico" },
        { cmd: "Temporizador 5 minutos", desc: "Iniciar un temporizador en vivo" },
        { cmd: "¿Cuánto cuesta?", desc: "Escuchar el costo total y por porción" },
        { cmd: "Qué consejos hay", desc: "Escuchar consejos de cocina y ahorro" },
        { cmd: "Modo cocina", desc: "Abrir la receta activa en Modo Cocinar" },
      ];

  return (
    <div className="min-h-screen bg-[#FFF8EA] pt-8 pb-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-[#C4472D] text-white flex items-center justify-center">
            <Mic className="w-5 h-5" />
          </div>
          <h1
            className="text-3xl sm:text-4xl font-bold text-[#1F1B16]"
            style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
          >
            {isEn ? "Voice Assistant" : "Asistente de Voz"}
          </h1>
        </div>
        <p className="text-base sm:text-lg mb-6 text-[#1F1B16]/70">
          {isEn
            ? "Cook hands-free: search dishes, listen to ingredients or steps, and run live timers."
            : "Cocina con las manos libres: busca platillos, escucha ingredientes o pasos y usa temporizadores en vivo."}
        </p>

        {/* Active Recipe Selector Card */}
        <div className="mb-6 p-4 rounded-2xl bg-white border border-[#EFE2C6] shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <img
              src={getRecipeImage(activeRecipe)}
              alt={activeTitle}
              className="w-full sm:w-20 h-32 sm:h-20 rounded-xl object-cover shrink-0"
            />
            <div className="flex-1 min-w-0">
              <label
                htmlFor="voice-recipe-select"
                className="block text-[11px] font-bold uppercase tracking-wider text-[#C4472D] mb-1"
              >
                {isEn ? "Active Recipe" : "Receta Activa"}
              </label>
              <select
                id="voice-recipe-select"
                value={activeRecipe.slug}
                onChange={(e) => {
                  const next = getRecipeBySlug(e.target.value);
                  if (next) setActiveRecipe(next);
                }}
                className="w-full px-3 py-2 rounded-lg bg-[#F8F1E4] border border-[#D4C5A0] text-sm font-semibold text-[#1F1B16] focus:outline-none focus:ring-2 focus:ring-[#C4472D]/40"
              >
                {sampleRecipes.map((r) => (
                  <option key={r.slug} value={r.slug}>
                    {isEn ? r.titleEn : r.titleEsMx}
                  </option>
                ))}
              </select>
              <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-[#1F1B16]/60">
                {activePrice && (
                  <span className="font-semibold text-[#5E7C47]">
                    {activePrice}
                  </span>
                )}
                <span>
                  {activeRecipe.ingredients.length}{" "}
                  {isEn ? "ingredients" : "ingredientes"}
                </span>
                <span>
                  {activeRecipe.steps.length} {isEn ? "steps" : "pasos"}
                </span>
                <Link
                  href={`/recetas/${activeRecipe.slug}`}
                  className="ml-auto inline-flex items-center gap-1 font-bold text-[#C4472D] hover:text-[#7A2E22] no-underline"
                >
                  {isEn ? "Open full recipe" : "Abrir receta"}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Voice Assistant */}
        <VoiceCookAssistant
          activeRecipe={activeRecipe}
          onSelectRecipe={(recipe) => setActiveRecipe(recipe)}
          onNavigateRecipe={(slug) => router.push(`/recetas/${slug}`)}
        />

        {/* Available Commands Reference */}
        <section className="mt-8 p-6 rounded-2xl bg-[#F8F1E4] border border-[#EFE2C6]">
          <h2
            className="text-lg font-bold mb-4 text-[#1F1B16]"
            style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
          >
            {isEn ? "Available Commands" : "Comandos disponibles"}
          </h2>
          <div className="grid gap-2.5 sm:grid-cols-2 text-sm">
            {commandList.map((item) => (
              <div
                key={item.cmd}
                className="flex flex-col gap-0.5 p-2.5 rounded-xl bg-white/75 border border-[#EFE2C6]"
              >
                <code className="text-xs font-mono font-bold text-[#7A2E22]">
                  &ldquo;{item.cmd}&rdquo;
                </code>
                <span className="text-xs text-[#1F1B16]/70">{item.desc}</span>
              </div>
            ))}
          </div>
        </section>

        <p className="mt-6 text-xs text-center text-[#1F1B16]/55">
          {isEn
            ? "Voice recognition works best in Chrome and Edge. You can always type any command or dish name directly above."
            : "El reconocimiento de voz funciona mejor en Chrome y Edge. También puedes escribir cualquier comando o platillo arriba."}
        </p>
      </div>
    </div>
  );
}

export default function VozPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFF8EA] flex items-center justify-center">
          <ChefHat className="w-8 h-8 text-[#C4472D] animate-pulse" />
        </div>
      }
    >
      <VozWorkspace />
    </Suspense>
  );
}
