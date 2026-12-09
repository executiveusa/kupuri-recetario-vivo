"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import PageTurnSoundToggle from "./PageTurnSoundToggle";
import { useLang } from "@/context/LanguageContext";

export interface FlipbookControlsProps {
  currentPage: number;
  totalPages: number;
  onPrev: () => void;
  onNext: () => void;
  className?: string;
}

export default function FlipbookControls({
  currentPage,
  totalPages,
  onPrev,
  onNext,
  className,
}: FlipbookControlsProps) {
  const { isEn } = useLang();
  const isFirst = currentPage <= 0;
  const isLast = currentPage >= totalPages - 1;

  return (
    <div
      className={cn(
        "flex items-center justify-center gap-4 py-3 px-4 rounded-xl",
        "bg-[#1F1B16]/80 backdrop-blur-sm border border-white/10",
        className
      )}
    >
      <button
        type="button"
        onClick={onPrev}
        disabled={isFirst}
        aria-label={isEn ? "Previous page" : "Página anterior"}
        className={cn(
          "flex items-center justify-center w-10 h-10 rounded-full transition-all duration-200",
          isFirst
            ? "bg-white/10 text-white/30 cursor-not-allowed"
            : "bg-white/15 text-[#F8F1E4] hover:bg-white/25 hover:scale-105 active:scale-95"
        )}
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <div className="flex items-center gap-2 min-w-[96px] justify-center">
        <span
          className="text-sm font-medium tabular-nums"
          style={{ color: "#E9B949" }}
        >
          {currentPage + 1}
        </span>
        <span className="text-xs" style={{ color: "#A89B7E" }}>
          /
        </span>
        <span className="text-sm tabular-nums" style={{ color: "#A89B7E" }}>
          {totalPages}
        </span>
      </div>

      <button
        type="button"
        onClick={onNext}
        disabled={isLast}
        aria-label={isEn ? "Next page" : "Siguiente página"}
        className={cn(
          "flex items-center justify-center w-10 h-10 rounded-full transition-all duration-200",
          isLast
            ? "bg-white/10 text-white/30 cursor-not-allowed"
            : "bg-white/15 text-[#F8F1E4] hover:bg-white/25 hover:scale-105 active:scale-95"
        )}
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      <div className="w-px h-6 bg-white/20 mx-1" />

      <PageTurnSoundToggle />
    </div>
  );
}
