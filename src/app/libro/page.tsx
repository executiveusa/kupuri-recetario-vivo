"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowLeft, BookOpen, Loader2 } from "lucide-react";
import { useLang } from "@/context/LanguageContext";

const FlipbookReader = dynamic(
  () => import("@/components/flipbook/FlipbookReader"),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <Loader2 className="w-8 h-8 animate-spin text-[#E9B949]" />
        <p className="text-sm text-white/60">Cargando el libro...</p>
      </div>
    ),
  }
);

export default function LibroPage() {
  const { isEn } = useLang();

  return (
    <div className="min-h-screen bg-[#1F1B16] overflow-x-hidden">
      {/* Top bar */}
      <div className="relative z-20 bg-[#1F1B16] border-b border-white/10">
        <div className="mx-auto max-w-7xl flex items-center justify-between gap-2 px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors no-underline shrink-0"
          >
            <ArrowLeft size={16} />
            <span
              className="hidden sm:inline"
              style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
            >
              {isEn ? "Back home" : "Volver al inicio"}
            </span>
          </Link>

          <div className="flex items-center gap-2 text-white/90 min-w-0">
            <BookOpen size={18} className="text-[#E9B949] shrink-0" />
            <h1
              className="text-xs sm:text-sm font-semibold tracking-wide truncate"
              style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
            >
              {isEn
                ? "Good and Cheap — Interactive Edition"
                : "Good and Cheap — Edición Interactiva"}
            </h1>
          </div>

          <Link
            href="/recetas"
            className="text-xs font-semibold text-[#E9B949] hover:text-[#f5cf72] transition-colors no-underline shrink-0"
            style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
          >
            {isEn ? "All recipes" : "Ver recetas"}
          </Link>
        </div>
      </div>

      {/* Flipbook area */}
      <div className="w-full max-w-full overflow-x-hidden px-4 py-6 sm:py-8">
        <FlipbookReader />
      </div>
    </div>
  );
}
