"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  BookOpen,
  Flame,
  Clock,
  DollarSign,
  Users,
  Check,
  Lightbulb,
  AlertTriangle,
  RefreshCw,
  Mic,
  ChefHat,
} from "lucide-react";
import { getRecipeBySlug } from "@/data/recipes";
import LicenseAttribution from "@/components/license/LicenseAttribution";
import { cn } from "@/lib/utils";
import { formatPerServing, formatTotalCost } from "@/lib/currency";
import { getRecipeImage } from "@/lib/media";
import { useLang } from "@/context/LanguageContext";

type ViewMode = "libro" | "cocinar";

const tipIcons: Record<string, typeof Lightbulb> = {
  budget: DollarSign,
  substitution: RefreshCw,
  technique: Flame,
  safety: AlertTriangle,
  commentary: Lightbulb,
};

const tipColors: Record<string, string> = {
  budget: "bg-[#E9B949]/10 border-[#E9B949]/30 text-[#1F1B16]",
  substitution: "bg-[#5E7C47]/10 border-[#5E7C47]/30 text-[#1F1B16]",
  technique: "bg-[#C4472D]/10 border-[#C4472D]/30 text-[#1F1B16]",
  safety: "bg-red-50 border-red-200 text-red-900",
  commentary: "bg-[#F8F1E4] border-[#EFE2C6] text-[#1F1B16]",
};

function formatTimer(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return secs > 0 ? `${mins}m ${secs}s` : `${mins} min`;
}

export default function RecipeDetailPage() {
  const params = useParams();
  const slug = typeof params.slug === "string" ? params.slug : "";
  const recipe = getRecipeBySlug(slug);
  const { lang, isEn } = useLang();

  const [mode, setMode] = useState<ViewMode>("libro");
  const [checkedIngredients, setCheckedIngredients] = useState<Set<number>>(
    new Set()
  );
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(
    new Set()
  );

  if (!recipe) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--color-cream)] px-4">
        <ChefHat className="w-16 h-16 text-[var(--color-ink)]/15 mb-4" />
        <h1
          className="text-2xl font-bold text-[var(--color-ink)] mb-2"
          style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
        >
          {isEn ? "Recipe not found" : "Receta no encontrada"}
        </h1>
        <p className="text-[var(--color-ink)]/55 mb-6">
          {isEn
            ? "We could not find the recipe you are looking for."
            : "No pudimos encontrar la receta que buscas."}
        </p>
        <Link
          href="/recetas"
          className="px-5 py-2.5 rounded-full bg-[var(--color-tomato)] text-white text-sm font-medium hover:bg-[var(--color-chile)] transition-colors no-underline"
        >
          {isEn ? "View all recipes" : "Ver todas las recetas"}
        </Link>
      </div>
    );
  }

  const toggleIngredient = (index: number) => {
    setCheckedIngredients((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  const toggleStep = (order: number) => {
    setCompletedSteps((prev) => {
      const next = new Set(prev);
      if (next.has(order)) next.delete(order);
      else next.add(order);
      return next;
    });
  };

  const totalTime = recipe.steps.reduce((acc, step) => {
    if (step.timers) {
      return acc + step.timers.reduce((t, timer) => t + timer.seconds, 0);
    }
    return acc;
  }, 0);

  const imgSrc = getRecipeImage(recipe);
  const title = isEn ? recipe.titleEn : recipe.titleEsMx;
  const commentary = isEn ? recipe.commentaryEn : recipe.commentaryEsMx;
  const yieldText = isEn ? recipe.yieldEn : recipe.yieldEsMx;
  const perServing = formatPerServing(recipe, lang);
  const totalCost = formatTotalCost(recipe, lang);

  return (
    <div className="min-h-screen bg-[var(--color-cream)]">
      {/* Editorial Food Photography Hero Banner */}
      <div className="relative overflow-hidden bg-[#050505]">
        <img
          src={imgSrc}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/95 via-[#050505]/65 to-[#050505]/45" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 py-12 sm:py-18">
          {/* Back link */}
          <Link
            href="/recetas"
            className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-[#E9B949] transition-colors no-underline mb-6"
          >
            <ArrowLeft size={16} />
            <span style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}>
              {isEn ? "All Recipes" : "Recetas"}
            </span>
          </Link>

          <h1
            className="text-3xl sm:text-5xl font-extrabold text-[#FFF8EA] mb-3 leading-tight drop-shadow"
            style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
          >
            {title}
          </h1>

          <p
            className="text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed"
            style={{ fontFamily: "var(--font-lora), Lora, serif" }}
          >
            {isEn ? recipe.commentaryEn : recipe.hero.oneLineHookEsMx}
          </p>

          {/* Meta pills */}
          <div className="flex flex-wrap items-center gap-2.5 mt-6">
            {perServing && (
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E9B949] text-[#1F1B16] text-xs sm:text-sm font-bold shadow-sm">
                <DollarSign size={14} />
                {perServing}
              </span>
            )}
            {totalTime > 0 && (
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/20 text-white text-xs sm:text-sm backdrop-blur-md">
                <Clock size={14} />
                {formatTimer(totalTime)}
              </span>
            )}
            {yieldText && (
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/20 text-white text-xs sm:text-sm backdrop-blur-md">
                <Users size={14} />
                {yieldText}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Mode toggle bar */}
      <div className="sticky top-14 z-20 bg-white/95 backdrop-blur-md border-b border-[var(--color-parchment)] shadow-sm">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 flex items-center gap-1.5 py-2">
          <button
            type="button"
            onClick={() => setMode("libro")}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all",
              mode === "libro"
                ? "bg-[var(--color-ink)] text-white shadow-sm"
                : "text-[var(--color-ink)]/60 hover:bg-[var(--color-paper)]"
            )}
            style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
          >
            <BookOpen size={16} />
            {isEn ? "Book Mode" : "Modo Libro"}
          </button>
          <button
            type="button"
            onClick={() => setMode("cocinar")}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all",
              mode === "cocinar"
                ? "bg-[var(--color-tomato)] text-white shadow-sm"
                : "text-[var(--color-ink)]/60 hover:bg-[var(--color-paper)]"
            )}
            style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
          >
            <Flame size={16} />
            {isEn ? "Cook Mode" : "Modo Cocinar"}
          </button>

          {/* Voice button */}
          <div className="ml-auto">
            <Link
              href={`/voz?receta=${recipe.slug}`}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-[var(--color-tomato)] hover:bg-[var(--color-paper)] transition-all no-underline"
            >
              <Mic size={16} />
              <span className="hidden sm:inline">
                {isEn ? "Cook by voice" : "Cocinar con voz"}
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8 sm:py-12">
        <AnimatePresence mode="wait">
          {mode === "libro" ? (
            <motion.div
              key="libro"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 16 }}
              transition={{ duration: 0.2 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Commentary */}
                <div className="md:col-span-3">
                  <p
                    className="text-lg text-[var(--color-ink)]/75 leading-relaxed italic"
                    style={{ fontFamily: "var(--font-lora), Lora, serif" }}
                  >
                    {commentary}
                  </p>
                </div>

                {/* Ingredients */}
                <div>
                  <h2
                    className="text-sm font-bold tracking-widest uppercase text-[var(--color-tomato)] mb-4"
                    style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
                  >
                    {isEn ? "Ingredients" : "Ingredientes"}
                  </h2>
                  <ul className="space-y-2.5">
                    {recipe.ingredients.map((ing, i) => (
                      <li
                        key={i}
                        className="text-sm text-[var(--color-ink)]/80 leading-relaxed flex items-start gap-2"
                        style={{ fontFamily: "var(--font-lora), Lora, serif" }}
                      >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--color-tomato)] shrink-0" />
                        <span>{isEn ? ing.originalEn : ing.esMx}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Cost box */}
                  {totalCost && (
                    <div className="mt-6 p-4 rounded-xl bg-[var(--color-paper)] border border-[var(--color-parchment)]">
                      <p
                        className="text-xs font-bold tracking-widest uppercase text-[var(--color-ink)]/50 mb-1"
                        style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
                      >
                        {isEn ? "Total Cost" : "Costo Total"}
                      </p>
                      <p className="text-2xl font-bold text-[var(--color-ink)]">
                        {totalCost.primary}
                      </p>
                      {totalCost.secondary && (
                        <p className="text-xs text-[var(--color-ink)]/55 mt-1">
                          {totalCost.secondary}
                        </p>
                      )}
                      {perServing && (
                        <p className="text-xs font-semibold text-[var(--color-herb)] mt-2">
                          {perServing}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Steps */}
                <div className="md:col-span-2">
                  <h2
                    className="text-sm font-bold tracking-widest uppercase text-[var(--color-tomato)] mb-4"
                    style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
                  >
                    {isEn ? "Preparation" : "Preparación"}
                  </h2>
                  <ol className="space-y-6">
                    {recipe.steps.map((step) => (
                      <li key={step.order} className="flex gap-4">
                        <span
                          className="flex-shrink-0 w-7 h-7 rounded-full bg-[var(--color-parchment)] text-[var(--color-ink)] flex items-center justify-center text-xs font-bold"
                          style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
                        >
                          {step.order}
                        </span>
                        <div className="flex-1">
                          <p
                            className="text-[var(--color-ink)]/85 leading-relaxed"
                            style={{ fontFamily: "var(--font-lora), Lora, serif" }}
                          >
                            {isEn ? step.textEn : step.textEsMx}
                          </p>
                          {step.timers && step.timers.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-2">
                              {step.timers.map((timer, ti) => (
                                <span
                                  key={ti}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[var(--color-corn)]/20 text-[var(--color-ink)]/75 text-xs font-medium"
                                >
                                  <Clock size={11} />
                                  {timer.label}: {formatTimer(timer.seconds)}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </li>
                    ))}
                  </ol>

                  {/* Tips */}
                  {recipe.tips.length > 0 && (
                    <div className="mt-8 space-y-3">
                      <h2
                        className="text-sm font-bold tracking-widest uppercase text-[#B8841E] mb-3"
                        style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
                      >
                        {isEn ? "Kitchen Tips" : "Consejos"}
                      </h2>
                      {recipe.tips.map((tip, i) => {
                        const Icon = tipIcons[tip.type] || Lightbulb;
                        return (
                          <div
                            key={i}
                            className={cn(
                              "flex gap-3 p-3.5 rounded-xl border",
                              tipColors[tip.type]
                            )}
                          >
                            <Icon size={16} className="flex-shrink-0 mt-0.5 opacity-70" />
                            <p
                              className="text-sm leading-relaxed"
                              style={{ fontFamily: "var(--font-lora), Lora, serif" }}
                            >
                              {isEn ? tip.textEn : tip.textEsMx}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="cocinar"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.2 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Ingredients checklist */}
                <div>
                  <h2
                    className="text-sm font-bold tracking-widest uppercase text-[var(--color-tomato)] mb-4"
                    style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
                  >
                    {isEn ? "Ingredients" : "Ingredientes"}
                  </h2>
                  <div className="space-y-1">
                    {recipe.ingredients.map((ing, i) => (
                      <button
                        type="button"
                        key={i}
                        onClick={() => toggleIngredient(i)}
                        className={cn(
                          "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all",
                          checkedIngredients.has(i)
                            ? "bg-[var(--color-herb)]/10"
                            : "hover:bg-[var(--color-paper)]"
                        )}
                      >
                        <span
                          className={cn(
                            "flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-all",
                            checkedIngredients.has(i)
                              ? "bg-[var(--color-herb)] border-[var(--color-herb)]"
                              : "border-[var(--color-parchment)]"
                          )}
                        >
                          {checkedIngredients.has(i) && (
                            <Check size={12} className="text-white" />
                          )}
                        </span>
                        <span
                          className={cn(
                            "text-sm transition-all",
                            checkedIngredients.has(i)
                              ? "line-through text-[var(--color-ink)]/35"
                              : "text-[var(--color-ink)]/80"
                          )}
                        >
                          {isEn ? ing.originalEn : ing.esMx}
                        </span>
                      </button>
                    ))}
                  </div>

                  <p className="text-xs text-[var(--color-ink)]/45 mt-4">
                    {checkedIngredients.size}{" "}
                    {isEn ? "of" : "de"} {recipe.ingredients.length}{" "}
                    {isEn ? "ingredients ready" : "ingredientes listos"}
                  </p>
                </div>

                {/* Steps with completion */}
                <div className="md:col-span-2">
                  <h2
                    className="text-sm font-bold tracking-widest uppercase text-[var(--color-tomato)] mb-4"
                    style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
                  >
                    {isEn ? "Steps" : "Pasos"}
                  </h2>
                  <div className="space-y-4">
                    {recipe.steps.map((step) => {
                      const isDone = completedSteps.has(step.order);
                      return (
                        <button
                          type="button"
                          key={step.order}
                          onClick={() => toggleStep(step.order)}
                          className={cn(
                            "w-full flex gap-4 p-4 rounded-xl text-left transition-all border",
                            isDone
                              ? "bg-[var(--color-herb)]/5 border-[var(--color-herb)]/20"
                              : "bg-white border-[var(--color-parchment)] hover:border-[var(--color-corn)] hover:shadow-sm"
                          )}
                        >
                          <span
                            className={cn(
                              "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all",
                              isDone
                                ? "bg-[var(--color-herb)] text-white"
                                : "bg-[var(--color-parchment)] text-[var(--color-ink)]"
                            )}
                            style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
                          >
                            {isDone ? <Check size={16} /> : step.order}
                          </span>
                          <div className="flex-1">
                            <p
                              className={cn(
                                "leading-relaxed transition-all",
                                isDone
                                  ? "text-[var(--color-ink)]/35 line-through"
                                  : "text-[var(--color-ink)]/85"
                              )}
                              style={{ fontFamily: "var(--font-lora), Lora, serif" }}
                            >
                              {isEn ? step.textEn : step.textEsMx}
                            </p>
                            {step.timers && step.timers.length > 0 && !isDone && (
                              <div className="flex flex-wrap gap-2 mt-2">
                                {step.timers.map((timer, ti) => (
                                  <span
                                    key={ti}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--color-tomato)]/10 text-[var(--color-tomato)] text-xs font-medium"
                                  >
                                    <Clock size={11} />
                                    {timer.label}: {formatTimer(timer.seconds)}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <p className="text-xs text-[var(--color-ink)]/45 mt-4">
                    {completedSteps.size} {isEn ? "of" : "de"}{" "}
                    {recipe.steps.length}{" "}
                    {isEn ? "steps completed" : "pasos completados"}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Attribution */}
        <div className="mt-12 pt-8 border-t border-[var(--color-parchment)]">
          <LicenseAttribution size="compact" />
        </div>
      </div>
    </div>
  );
}
