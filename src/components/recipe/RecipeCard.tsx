"use client";

import Link from "next/link";
import { Clock, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Recipe } from "@/lib/types";
import { sections } from "@/data/recipes";
import { formatPerServingCompact } from "@/lib/currency";
import { getRecipeImage } from "@/lib/media";
import { useLang } from "@/context/LanguageContext";

interface RecipeCardProps {
  recipe: Recipe;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  const { lang, isEn } = useLang();
  const imgSrc = getRecipeImage(recipe);
  const priceBadge = formatPerServingCompact(recipe, lang);
  const sectionMeta = sections.find((s) => s.id === recipe.section);
  const sectionLabel = sectionMeta
    ? isEn
      ? sectionMeta.titleEn
      : sectionMeta.titleEsMx
    : recipe.section;
  const title = isEn ? recipe.titleEn : recipe.titleEsMx;
  const subtitle = isEn ? recipe.commentaryEn : recipe.hero.oneLineHookEsMx;
  const yieldText = isEn ? recipe.yieldEn : recipe.yieldEsMx;

  return (
    <Link
      href={`/recetas/${recipe.slug}`}
      className={cn(
        "group flex flex-col h-full rounded-2xl overflow-hidden bg-white border border-[#EFE2C6]",
        "shadow-sm hover:shadow-xl transition-all duration-300 ease-out hover:-translate-y-1 no-underline",
        "focus-visible:ring-2 focus-visible:ring-[#C4472D] focus-visible:ring-offset-2"
      )}
    >
      {/* Editorial food photography plate */}
      <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-[#1F1B16]">
        <img
          src={imgSrc}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-[#050505]/25 to-transparent" />

        {/* Section pill (top-left) */}
        <span className="absolute top-3 left-3 rounded-full bg-[#050505]/70 backdrop-blur-md border border-white/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/90">
          {sectionLabel}
        </span>

        {/* Price per serving badge (top-right) */}
        {priceBadge && (
          <span className="absolute top-3 right-3 rounded-full bg-[#E9B949] px-2.5 py-0.5 text-[11px] font-bold text-[#1F1B16] shadow-sm">
            {priceBadge}
            <span className="font-normal opacity-80">
              {isEn ? "/srv" : "/porc."}
            </span>
          </span>
        )}

        {/* Short hook overlaid at bottom */}
        <div className="absolute bottom-0 left-0 right-0 px-4 pb-3">
          <p className="text-xs text-white/90 font-[Lato] line-clamp-1 drop-shadow">
            {subtitle}
          </p>
        </div>
      </div>

      {/* Card body */}
      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <h3
          className="font-[Raleway] font-bold text-[#1F1B16] text-base sm:text-lg leading-snug mb-2 group-hover:text-[#C4472D] transition-colors duration-200"
        >
          {title}
        </h3>

        {/* Meta row */}
        <div className="mt-auto pt-3 border-t border-[#F8F1E4] flex flex-wrap items-center justify-between gap-2 text-[#1F1B16]/55 text-xs font-[Lato]">
          {yieldText && (
            <span className="inline-flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-[#5E7C47]" />
              {yieldText}
            </span>
          )}
          {recipe.steps.length > 0 && (
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#C4472D]" />
              {recipe.steps.length} {isEn ? "steps" : "pasos"}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
