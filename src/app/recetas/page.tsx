"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Search, X, Filter, ChefHat } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { sampleRecipes, sections } from "@/data/recipes";
import { searchRecipes } from "@/lib/search";
import RecipeCard from "@/components/recipe/RecipeCard";
import { cn } from "@/lib/utils";
import { useLang } from "@/context/LanguageContext";

function RecetasCatalog() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(initialQ);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const { isEn } = useLang();

  // Sync if ?q= changes via navigation
  useEffect(() => {
    const qParam = searchParams.get("q");
    if (qParam !== null) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setQuery(qParam);
    }
  }, [searchParams]);

  const filteredRecipes = useMemo(() => {
    let results = sampleRecipes;

    if (query.trim()) {
      const searchResults = searchRecipes(query);
      results = searchResults.map((sr) => sr.recipe);
    }

    if (activeSection) {
      results = results.filter((r) => r.section === activeSection);
    }

    return results;
  }, [query, activeSection]);

  const clearFilters = () => {
    setQuery("");
    setActiveSection(null);
  };

  const hasFilters = Boolean(query.trim() || activeSection);

  return (
    <div className="min-h-screen bg-[var(--color-cream)]">
      {/* Header */}
      <div className="bg-[var(--color-paper)] border-b border-[var(--color-parchment)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="flex items-center gap-3 mb-3">
            <ChefHat className="w-8 h-8 text-[var(--color-tomato)]" />
            <h1
              className="text-3xl sm:text-4xl font-bold text-[var(--color-ink)]"
              style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
            >
              {isEn ? "Recipes" : "Recetas"}
            </h1>
          </div>
          <p className="text-[var(--color-ink)]/65 max-w-2xl">
            {isEn
              ? "Every recipe from the cookbook, costed per serving and ready for step-by-step or hands-free voice cooking."
              : "Todas las recetas del libro, adaptadas para la cocina mexicana. Busca por nombre o ingrediente."}
          </p>

          {/* Search bar */}
          <div className="relative mt-6 max-w-xl">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-ink)]/35"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isEn
                  ? "Search recipes or ingredients (e.g., lentils, corn, egg)..."
                  : "Buscar recetas o ingredientes (ej. lentejas, elote, huevo)..."
              }
              className="w-full pl-11 pr-10 py-3 rounded-xl bg-white border border-[var(--color-parchment)] text-[var(--color-ink)] placeholder:text-[var(--color-ink)]/35 focus:outline-none focus:ring-2 focus:ring-[var(--color-tomato)] focus:border-transparent transition-shadow shadow-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[var(--color-ink)]/40 hover:text-[var(--color-ink)]/75 transition-colors"
                aria-label={isEn ? "Clear search" : "Limpiar búsqueda"}
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Clean section filters (no cluttered 20-pill tag wall) */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2 flex-wrap">
            <Filter size={14} className="text-[var(--color-ink)]/45 mr-1" />
            <button
              type="button"
              onClick={() => setActiveSection(null)}
              className={cn(
                "px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all",
                !activeSection
                  ? "bg-[var(--color-ink)] text-white shadow-sm"
                  : "bg-[var(--color-paper)] text-[var(--color-ink)]/70 hover:bg-[var(--color-parchment)]"
              )}
              style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
            >
              {isEn ? "All" : "Todas"} ({sampleRecipes.length})
            </button>
            {sections.map((section) => {
              const count = sampleRecipes.filter(
                (r) => r.section === section.id
              ).length;
              return (
                <button
                  type="button"
                  key={section.id}
                  onClick={() =>
                    setActiveSection(
                      activeSection === section.id ? null : section.id
                    )
                  }
                  className={cn(
                    "px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all",
                    activeSection === section.id
                      ? "bg-[var(--color-tomato)] text-white shadow-sm"
                      : "bg-[var(--color-paper)] text-[var(--color-ink)]/70 hover:bg-[var(--color-parchment)]"
                  )}
                  style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
                >
                  {isEn ? section.titleEn : section.titleEsMx} ({count})
                </button>
              );
            })}
          </div>

          {hasFilters && (
            <div className="flex items-center gap-3">
              <span className="text-xs text-[var(--color-ink)]/55">
                {filteredRecipes.length}{" "}
                {isEn
                  ? filteredRecipes.length === 1
                    ? "recipe"
                    : "recipes"
                  : filteredRecipes.length === 1
                    ? "receta"
                    : "recetas"}
              </span>
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs text-[var(--color-tomato)] hover:text-[var(--color-chile)] font-semibold transition-colors"
              >
                {isEn ? "Clear filters" : "Limpiar filtros"}
              </button>
            </div>
          )}
        </div>

        {/* Recipe grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredRecipes.map((recipe, i) => (
              <motion.div
                key={recipe.slug}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, delay: Math.min(i * 0.03, 0.25) }}
              >
                <RecipeCard recipe={recipe} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty state */}
        {filteredRecipes.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <ChefHat className="w-12 h-12 text-[var(--color-ink)]/20 mb-4" />
            <p className="text-lg font-semibold text-[var(--color-ink)]/60 mb-2">
              {isEn ? "No recipes found" : "No se encontraron recetas"}
            </p>
            <p className="text-sm text-[var(--color-ink)]/45 mb-4">
              {isEn
                ? "Try another search term or clear your active filter."
                : "Intenta con otra búsqueda o cambia el filtro de sección."}
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="px-4 py-2 rounded-full bg-[var(--color-tomato)] text-white text-sm font-semibold hover:bg-[var(--color-chile)] transition-colors"
            >
              {isEn ? "View all recipes" : "Ver todas las recetas"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function RecetasPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[var(--color-cream)] flex items-center justify-center">
          <ChefHat className="w-8 h-8 text-[var(--color-tomato)] animate-pulse" />
        </div>
      }
    >
      <RecetasCatalog />
    </Suspense>
  );
}
