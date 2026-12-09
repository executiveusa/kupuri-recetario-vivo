"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, UtensilsCrossed, Leaf, Sparkles } from "lucide-react";
import { sampleRecipes, findRecipesByIngredients } from "@/data/recipes";
import RecipeCard from "@/components/recipe/RecipeCard";
import { useLang } from "@/context/LanguageContext";
import type { Recipe } from "@/lib/types";

function cleanIngredientName(raw: string): string {
  // Remove leading quantities, fractions, units, and prepositions
  const base = raw.split(",")[0].split("(")[0].trim();
  const stripped = base
    .replace(
      /^(?:\d+(?:[./-]\d+)?\s*(?:a\s*\d+\s*)?|una?\s+|medio\s+|media\s+|pizca\s+de\s+|pinch\s+of\s+)/i,
      ""
    )
    .replace(
      /^(?:tazas?|cups?|cucharadas?|cucharaditas?|tbsp|tsp|tablespoons?|teaspoons?|cabezas?|heads?|dientes?|cloves?|latas?|cans?|paquetes?|packages?|mazorcas?|ears?|ramas?|sprigs?|libras?|lbs?|onzas?|oz|gramos?|g|kg|ml|litros?|bolillos?\s+o\s+|rebanadas?)\s+(?:de\s+|of\s+)?/i,
      ""
    )
    .replace(/^(?:de\s+|of\s+)/i, "")
    .trim();

  const finalStr = stripped || base;
  return finalStr.charAt(0).toUpperCase() + finalStr.slice(1);
}

interface IngredientEntry {
  key: string;
  nameEs: string;
  nameEn: string;
  recipes: { slug: string; titleEs: string; titleEn: string }[];
}

function getAllIngredientEntries(): IngredientEntry[] {
  const map = new Map<string, IngredientEntry>();
  for (const recipe of sampleRecipes) {
    for (const ing of recipe.ingredients) {
      if (!ing.item) continue;
      const key = ing.item.toLowerCase();
      if (!map.has(key)) {
        map.set(key, {
          key,
          nameEs: cleanIngredientName(ing.esMx),
          nameEn: cleanIngredientName(ing.item),
          recipes: [],
        });
      }
      const entry = map.get(key)!;
      if (!entry.recipes.some((r) => r.slug === recipe.slug)) {
        entry.recipes.push({
          slug: recipe.slug,
          titleEs: recipe.titleEsMx,
          titleEn: recipe.titleEn,
        });
      }
    }
  }
  return Array.from(map.values()).sort((a, b) =>
    a.nameEs.localeCompare(b.nameEs, "es-MX")
  );
}

const QUICK_CHIPS = [
  { labelEs: "Huevo", labelEn: "Eggs", query: "huevo" },
  { labelEs: "Elote", labelEn: "Corn", query: "elote" },
  { labelEs: "Coliflor", labelEn: "Cauliflower", query: "coliflor" },
  { labelEs: "Lentejas", labelEn: "Lentils", query: "lentejas" },
  { labelEs: "Plátano", labelEn: "Banana", query: "plátano" },
  { labelEs: "Jitomate", labelEn: "Tomato", query: "jitomate" },
];

export default function IngredientesPage() {
  const { isEn } = useLang();
  const [pantryInput, setPantryInput] = useState("");
  const [pantryResults, setPantryResults] = useState<Recipe[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [filter, setFilter] = useState("");

  const allIngredients = useMemo(() => getAllIngredientEntries(), []);

  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase();
    const list = q
      ? allIngredients.filter(
          (i) =>
            i.nameEs.toLowerCase().includes(q) ||
            i.nameEn.toLowerCase().includes(q) ||
            i.recipes.some(
              (r) =>
                r.titleEs.toLowerCase().includes(q) ||
                r.titleEn.toLowerCase().includes(q)
            )
        )
      : allIngredients;
    return isEn
      ? [...list].sort((a, b) => a.nameEn.localeCompare(b.nameEn, "en"))
      : list;
  }, [allIngredients, filter, isEn]);

  function runPantrySearch(rawInput: string) {
    const terms = rawInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    setHasSearched(terms.length > 0);
    setPantryResults(terms.length > 0 ? findRecipesByIngredients(terms) : []);
  }

  function handleChipClick(query: string) {
    setPantryInput(query);
    runPantrySearch(query);
  }

  return (
    <div className="min-h-screen bg-[#FFF8EA] pt-8 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-[#5E7C47] text-white flex items-center justify-center">
            <Leaf className="w-5 h-5" />
          </div>
          <h1
            className="text-3xl sm:text-4xl font-bold text-[#1F1B16]"
            style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
          >
            {isEn ? "Ingredients" : "Ingredientes"}
          </h1>
        </div>
        <p className="text-base sm:text-lg mb-8 text-[#1F1B16]/70">
          {isEn
            ? "Pantry rescue matcher and bilingual ingredient glossary linked straight to every dish."
            : "Rescate de despensa y glosario de ingredientes conectado directamente a cada receta."}
        </p>

        {/* Pantry Rescue Section */}
        <section className="mb-12 p-6 rounded-2xl bg-[#F8F1E4] border border-[#EFE2C6] shadow-sm">
          <div className="flex items-center gap-2.5 mb-2">
            <UtensilsCrossed className="w-5 h-5 text-[#C4472D]" />
            <h2
              className="text-xl font-bold text-[#1F1B16]"
              style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
            >
              {isEn ? "Pantry Rescue" : "Rescate de Despensa"}
            </h2>
          </div>
          <p className="mb-4 text-sm text-[#1F1B16]/70">
            {isEn
              ? "Type ingredients you already have (comma-separated) or tap a quick chip to discover matching recipes."
              : "Escribe los ingredientes que tienes en casa (separados por coma) o toca una sugerencia para encontrar recetas."}
          </p>

          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={pantryInput}
              onChange={(e) => setPantryInput(e.target.value)}
              onKeyDown={(e) =>
                e.key === "Enter" && runPantrySearch(pantryInput)
              }
              placeholder={
                isEn
                  ? "e.g. eggs, corn, cauliflower, lentils"
                  : "ej: huevo, elote, coliflor, lentejas"
              }
              className="flex-1 px-4 py-3 rounded-xl border border-[#D4C5A0] bg-white text-base text-[#1F1B16] focus:outline-none focus:ring-2 focus:ring-[#C4472D]/40"
            />
            <button
              type="button"
              onClick={() => runPantrySearch(pantryInput)}
              className="px-6 py-3 rounded-xl font-semibold text-white bg-[#C4472D] hover:bg-[#7A2E22] transition-colors shrink-0"
            >
              {isEn ? "Find recipes" : "Buscar"}
            </button>
          </div>

          {/* 1-click quick pantry chips */}
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 text-xs text-[#8B7355] mr-1">
              <Sparkles className="w-3.5 h-3.5 text-[#E9B949]" />
              {isEn ? "Try:" : "Prueba:"}
            </span>
            {QUICK_CHIPS.map((chip) => (
              <button
                type="button"
                key={chip.query}
                onClick={() => handleChipClick(chip.query)}
                className="px-3 py-1 rounded-full text-xs font-semibold bg-white border border-[#D4C5A0] text-[#7A2E22] hover:bg-[#7A2E22] hover:text-white transition-colors"
              >
                {isEn ? chip.labelEn : chip.labelEs}
              </button>
            ))}
          </div>

          {hasSearched && (
            <div className="mt-6">
              {pantryResults.length > 0 ? (
                <>
                  <p className="font-semibold text-sm text-[#5E7C47] mb-3">
                    {pantryResults.length}{" "}
                    {isEn
                      ? pantryResults.length === 1
                        ? "recipe found:"
                        : "recipes found:"
                      : pantryResults.length === 1
                        ? "receta encontrada:"
                        : "recetas encontradas:"}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {pantryResults.map((r) => (
                      <RecipeCard key={r.slug} recipe={r} />
                    ))}
                  </div>
                </>
              ) : (
                <p className="text-sm text-[#1F1B16]/55 italic">
                  {isEn
                    ? "No matching recipes yet. Try one of the quick chips above."
                    : "No encontramos recetas con esa combinación. Prueba con las sugerencias de arriba."}
                </p>
              )}
            </div>
          )}
        </section>

        {/* Glossary */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <h2
              className="text-xl font-bold text-[#1F1B16]"
              style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
            >
              {isEn ? "Ingredient Glossary" : "Glosario de Ingredientes"}
            </h2>
            <span className="text-xs text-[#1F1B16]/50">
              {filtered.length}{" "}
              {isEn ? "ingredients indexed" : "ingredientes indexados"}
            </span>
          </div>

          <div className="relative mb-6">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#1F1B16]/35" />
            <input
              type="text"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder={
                isEn ? "Filter ingredients..." : "Filtrar ingredientes..."
              }
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-[#EFE2C6] bg-white text-[#1F1B16] focus:outline-none focus:ring-2 focus:ring-[#5E7C47]/40"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {filtered.map((ing) => (
              <div
                key={ing.key}
                className="p-4 rounded-xl border border-[#EFE2C6] bg-white hover:shadow-sm transition-shadow"
              >
                <div className="flex items-baseline justify-between gap-2 mb-2">
                  <span className="font-bold text-[#1F1B16]">
                    {isEn ? ing.nameEn : ing.nameEs}
                  </span>
                  <span className="text-xs text-[#1F1B16]/50">
                    {isEn ? ing.nameEs : ing.nameEn}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-medium text-[#5E7C47]">
                    {isEn ? "Used in:" : "Usado en:"}
                  </span>
                  {ing.recipes.map((r) => (
                    <Link
                      key={r.slug}
                      href={`/recetas/${r.slug}`}
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#F8F1E4] text-[#7A2E22] hover:bg-[#C4472D] hover:text-white transition-colors no-underline"
                    >
                      {isEn ? r.titleEn : r.titleEs}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
