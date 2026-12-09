"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Recipe } from "@/lib/types";
import { formatPerServing } from "@/lib/currency";
import { getRecipeImage, getSectionImage } from "@/lib/media";
import { useLang } from "@/context/LanguageContext";

export type FlipbookPageType = "cover" | "recipe" | "text" | "blank";

export interface FlipbookPageProps {
  pageNumber: number;
  content?: Recipe | null;
  type: FlipbookPageType;
  text?: string;
  sectionId?: string;
}

const FlipbookPage = React.forwardRef<HTMLDivElement, FlipbookPageProps>(
  function FlipbookPage({ pageNumber, content, type, text, sectionId }, ref) {
    return (
      <div
        ref={ref}
        className={cn(
          "flex flex-col h-full w-full overflow-hidden bg-[#F8F1E4]",
          "shadow-inner select-none"
        )}
      >
        {type === "cover" && <CoverContent text={text} />}
        {type === "recipe" && content && (
          <RecipeContent recipe={content} pageNumber={pageNumber} />
        )}
        {type === "text" && (
          <TextContent
            text={text ?? ""}
            pageNumber={pageNumber}
            sectionId={sectionId}
          />
        )}
        {type === "blank" && <BlankContent pageNumber={pageNumber} />}
      </div>
    );
  }
);

FlipbookPage.displayName = "FlipbookPage";

export default FlipbookPage;

/* ------------------------------------------------------------------ */

function CoverContent({ text }: { text?: string }) {
  const { isEn } = useLang();

  return (
    <div className="relative flex flex-col items-center justify-center h-full px-6 text-center overflow-hidden bg-[#1F1B16]">
      <img
        src="/media/hero-mesa-viva.webp"
        alt="Recetario Vivo"
        className="absolute inset-0 h-full w-full object-cover opacity-45"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-[#7A2E22]/60 to-[#050505]/70" />
      <div className="relative z-10 flex flex-col items-center">
        <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#E9B949] mb-4">
          {isEn ? "Interactive Culinary Edition" : "Edición Culinaria Interactiva"}
        </span>
        <div className="w-20 h-0.5 mb-5 bg-[#E9B949]" />
        <h2
          className="text-3xl font-bold tracking-wide leading-tight text-[#FFF8EA]"
          style={{ fontFamily: "var(--font-lora), Lora, serif" }}
        >
          {text ?? "Recetario Vivo"}
        </h2>
        <p className="mt-3 text-sm italic text-[#E9B949]">
          {isEn
            ? "Eat Well on $4 a Day"
            : "Come bien con 70 pesos al día"}
        </p>
        <div className="w-20 h-0.5 mt-5 bg-[#E9B949]" />
        <p className="mt-6 text-[11px] text-white/65 max-w-[220px]">
          {isEn
            ? "Based on Good and Cheap by Leanne Brown · CC BY-NC-SA 4.0"
            : "Basado en Good and Cheap de Leanne Brown · CC BY-NC-SA 4.0"}
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function RecipeContent({
  recipe,
  pageNumber,
}: {
  recipe: Recipe;
  pageNumber: number;
}) {
  const { lang, isEn } = useLang();
  const imgSrc = getRecipeImage(recipe);
  const priceLabel = formatPerServing(recipe, lang);
  const title = isEn ? recipe.titleEn : recipe.titleEsMx;
  const secondaryTitle = isEn ? recipe.titleEsMx : recipe.titleEn;
  const yieldText = isEn ? recipe.yieldEn : recipe.yieldEsMx;

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Editorial photo header */}
      <div className="relative h-28 sm:h-32 w-full shrink-0 overflow-hidden bg-[#1F1B16]">
        <img
          src={imgSrc}
          alt={title}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-transparent" />
        {priceLabel && (
          <span className="absolute bottom-2 right-3 rounded-full bg-[#E9B949] px-2.5 py-0.5 text-[10px] font-bold text-[#1F1B16]">
            {priceLabel}
          </span>
        )}
      </div>

      <div className="flex flex-col flex-1 px-4 sm:px-5 py-3 overflow-hidden">
        {/* Title */}
        <div className="mb-2">
          <h2
            className="text-base sm:text-lg font-bold leading-snug text-[#7A2E22]"
            style={{ fontFamily: "var(--font-lora), Lora, serif" }}
          >
            {title}
          </h2>
          <p className="text-[11px] italic text-[#8B7355] truncate">
            {secondaryTitle}
            {yieldText ? ` · ${yieldText}` : ""}
          </p>
        </div>

        <div className="w-full h-px mb-2.5 bg-[#D4C5A0]" />

        {/* Ingredients */}
        <div className="mb-2.5 shrink-0">
          <h3 className="text-[10px] font-bold uppercase tracking-wider mb-1 text-[#C4472D]">
            {isEn ? "Ingredients" : "Ingredientes"}
          </h3>
          <ul className="space-y-0.5">
            {recipe.ingredients.slice(0, 6).map((ing, i) => (
              <li
                key={i}
                className="text-[11px] leading-snug flex items-start gap-1.5 text-[#1F1B16]"
              >
                <span className="mt-1.5 w-1 h-1 rounded-full shrink-0 bg-[#C4472D]" />
                <span className="line-clamp-1">
                  {isEn ? ing.originalEn : ing.esMx}
                </span>
              </li>
            ))}
            {recipe.ingredients.length > 6 && (
              <li className="text-[11px] italic text-[#8B7355]">
                {isEn
                  ? `+ ${recipe.ingredients.length - 6} more ingredients`
                  : `+ ${recipe.ingredients.length - 6} ingredientes más`}
              </li>
            )}
          </ul>
        </div>

        {/* Steps */}
        <div className="flex-1 overflow-hidden">
          <h3 className="text-[10px] font-bold uppercase tracking-wider mb-1 text-[#C4472D]">
            {isEn ? "Preparation" : "Preparación"}
          </h3>
          <ol className="space-y-1">
            {recipe.steps.slice(0, 3).map((step) => (
              <li
                key={step.order}
                className="text-[11px] leading-snug flex items-start gap-1.5 text-[#1F1B16]"
              >
                <span className="font-bold shrink-0 text-[#7A2E22]">
                  {step.order}.
                </span>
                <span className="line-clamp-2">
                  {isEn ? step.textEn : step.textEsMx}
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* Footer CTA + Page number */}
        <div className="mt-auto pt-2 border-t border-[#D4C5A0] flex items-center justify-between gap-2">
          <Link
            href={`/recetas/${recipe.slug}`}
            onClick={(e) => e.stopPropagation()}
            onMouseDown={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1 text-[11px] font-bold text-[#C4472D] hover:text-[#7A2E22] transition-colors no-underline"
          >
            {isEn ? "Open Cook Mode" : "Abrir en Modo Cocinar"}
            <ArrowRight className="w-3 h-3" />
          </Link>
          <span className="text-[11px] text-[#A89B7E] tabular-nums">
            {pageNumber}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function TextContent({
  text,
  pageNumber,
  sectionId,
}: {
  text: string;
  pageNumber: number;
  sectionId?: string;
}) {
  return (
    <div className="flex flex-col h-full px-6 py-6">
      <div className="flex-1 flex flex-col items-center justify-center text-center gap-4">
        {sectionId && (
          <div className="w-40 h-24 rounded-xl overflow-hidden shadow-md border border-[#D4C5A0]">
            <img
              src={getSectionImage(sectionId)}
              alt={text}
              className="h-full w-full object-cover"
            />
          </div>
        )}
        <p
          className={cn(
            "leading-relaxed text-center",
            sectionId
              ? "text-2xl font-bold text-[#7A2E22]"
              : "text-sm italic text-[#1F1B16]/80"
          )}
          style={{ fontFamily: "var(--font-lora), Lora, serif" }}
        >
          {text}
        </p>
      </div>
      <div className="mt-auto text-center">
        <span className="text-xs text-[#A89B7E] tabular-nums">{pageNumber}</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function BlankContent({ pageNumber }: { pageNumber: number }) {
  return (
    <div className="flex flex-col h-full px-6 py-6">
      <div className="flex-1" />
      <div className="mt-auto text-center">
        <span className="text-xs text-[#A89B7E] tabular-nums">{pageNumber}</span>
      </div>
    </div>
  );
}
