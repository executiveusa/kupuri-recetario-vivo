"use client";

import React, {
  useRef,
  useState,
  useCallback,
  useEffect,
  useMemo,
} from "react";
import dynamic from "next/dynamic";
import { cn } from "@/lib/utils";
import { sampleRecipes, sections } from "@/data/recipes";
import { playPageTurn } from "@/lib/audio/pageTurn";
import { useLang } from "@/context/LanguageContext";
import FlipbookPage from "./FlipbookPage";
import FlipbookControls from "./FlipbookControls";
import type { Recipe } from "@/lib/types";

const HTMLFlipBook = dynamic(() => import("react-pageflip"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center w-full max-w-[340px] h-[460px] rounded-lg bg-[#F8F1E4] mx-auto">
      <p className="text-sm text-[#8B7355]">Cargando recetario...</p>
    </div>
  ),
});

interface PageData {
  type: "cover" | "recipe" | "text" | "blank";
  recipe?: Recipe;
  textEs?: string;
  textEn?: string;
  sectionId?: string;
}

function buildPages(): {
  pages: PageData[];
  chapterIndices: { id: string; labelEs: string; labelEn: string; pageIndex: number }[];
} {
  const pages: PageData[] = [];
  const chapterIndices: {
    id: string;
    labelEs: string;
    labelEn: string;
    pageIndex: number;
  }[] = [];

  // Front cover (index 0)
  chapterIndices.push({
    id: "cover",
    labelEs: "Portada",
    labelEn: "Cover",
    pageIndex: 0,
  });
  pages.push({
    type: "cover",
    textEs: "Recetario Vivo",
    textEn: "Recetario Vivo",
  });

  // Table of contents / intro (index 1)
  pages.push({
    type: "text",
    textEs:
      "Bienvenido al Recetario Vivo. Una colección de recetas económicas, nutritivas y deliciosas para el día a día. Usa la barra de capítulos, las flechas o desliza para hojear.",
    textEn:
      "Welcome to Recetario Vivo. A curated collection of budget-friendly, nourishing everyday recipes. Use the chapter bar, arrow keys, or swipe to turn pages.",
  });

  // Group recipes by section
  const grouped = new Map<string, Recipe[]>();
  for (const r of sampleRecipes) {
    const list = grouped.get(r.section) ?? [];
    list.push(r);
    grouped.set(r.section, list);
  }

  for (const sectionMeta of sections) {
    const sectionRecipes = grouped.get(sectionMeta.id);
    if (!sectionRecipes || sectionRecipes.length === 0) continue;

    chapterIndices.push({
      id: sectionMeta.id,
      labelEs: sectionMeta.titleEsMx,
      labelEn: sectionMeta.titleEn,
      pageIndex: pages.length,
    });

    // Section divider page
    pages.push({
      type: "text",
      textEs: sectionMeta.titleEsMx,
      textEn: sectionMeta.titleEn,
      sectionId: sectionMeta.id,
    });

    for (const recipe of sectionRecipes) {
      pages.push({ type: "recipe", recipe });
    }
  }

  if (pages.length % 2 !== 0) {
    pages.push({ type: "blank" });
  }

  pages.push({
    type: "text",
    textEs: "Gracias por cocinar con nosotros. ¡Buen provecho!",
    textEn: "Thank you for cooking with us. Enjoy every meal!",
  });

  if (pages.length % 2 !== 0) {
    pages.push({ type: "blank" });
  }

  return { pages, chapterIndices };
}

export default function FlipbookReader({ className }: { className?: string }) {
  const flipBookRef = useRef<any>(null); // eslint-disable-line @typescript-eslint/no-explicit-any
  const [currentPage, setCurrentPage] = useState(0);
  const [viewportWidth, setViewportWidth] = useState<number>(1200);
  const { isEn } = useLang();

  const { pages, chapterIndices } = useMemo(() => buildPages(), []);
  const totalPages = pages.length;

  // Responsive viewport measurement to guarantee 0px overflow on 390px mobile
  useEffect(() => {
    const updateSize = () => setViewportWidth(window.innerWidth);
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const isMobile = viewportWidth < 768;
  const pageWidth = isMobile
    ? Math.max(280, Math.min(viewportWidth - 32, 358))
    : Math.max(360, Math.min(Math.floor((viewportWidth - 96) / 2), 480));
  const pageHeight = Math.round(pageWidth * (isMobile ? 1.42 : 1.32));

  const onFlip = useCallback((e: { data: number }) => {
    setCurrentPage(e.data);
    playPageTurn();
  }, []);

  const goNext = useCallback(() => {
    const book = flipBookRef.current;
    if (book && book.pageFlip) {
      book.pageFlip().flipNext();
    }
  }, []);

  const goPrev = useCallback(() => {
    const book = flipBookRef.current;
    if (book && book.pageFlip) {
      book.pageFlip().flipPrev();
    }
  }, []);

  const goToPage = useCallback((index: number) => {
    const book = flipBookRef.current;
    if (book && book.pageFlip) {
      book.pageFlip().turnToPage(index);
      setCurrentPage(index);
    }
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        goPrev();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goPrev]);

  return (
    <div
      className={cn(
        "w-full max-w-full flex flex-col items-center gap-5 overflow-x-hidden",
        className
      )}
    >
      {/* Chapter Jump Bar */}
      <div
        className="w-full max-w-4xl flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 px-1"
        role="navigation"
        aria-label={isEn ? "Jump to chapter" : "Ir al capítulo"}
      >
        {chapterIndices.map((chapter) => {
          const isCurrent =
            currentPage === chapter.pageIndex ||
            (!isMobile && currentPage + 1 === chapter.pageIndex);
          return (
            <button
              type="button"
              key={chapter.id}
              onClick={() => goToPage(chapter.pageIndex)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-semibold transition-all",
                isCurrent
                  ? "bg-[#E9B949] text-[#1F1B16] shadow-sm"
                  : "bg-white/10 text-white/75 hover:bg-white/20 hover:text-white"
              )}
              style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
            >
              {isEn ? chapter.labelEn : chapter.labelEs}
            </button>
          );
        })}
      </div>

      {/* Centered Flipbook Frame */}
      <div
        className="w-full flex justify-center items-center overflow-hidden"
        style={{ maxWidth: isMobile ? `${pageWidth}px` : `${pageWidth * 2}px` }}
      >
        <HTMLFlipBook
          key={isMobile ? `mobile-${pageWidth}` : `desktop-${pageWidth}`}
          ref={flipBookRef}
          width={pageWidth}
          height={pageHeight}
          size="fixed"
          minWidth={280}
          maxWidth={480}
          minHeight={390}
          maxHeight={660}
          showCover={false}
          mobileScrollSupport={true}
          drawShadow={true}
          flippingTime={550}
          useMouseEvents={true}
          swipeDistance={30}
          maxShadowOpacity={0.35}
          onFlip={onFlip}
          className="flipbook-container mx-auto rounded-lg shadow-2xl"
          style={{ margin: "0 auto" }}
          startPage={0}
          startZIndex={0}
          autoSize={false}
          clickEventForward={true}
          usePortrait={isMobile}
          showPageCorners={true}
          disableFlipByClick={false}
        >
          {pages.map((page, index) => (
            <FlipbookPage
              key={index}
              pageNumber={index}
              type={page.type}
              content={page.recipe ?? null}
              text={isEn ? page.textEn : page.textEs}
              sectionId={page.sectionId}
            />
          ))}
        </HTMLFlipBook>
      </div>

      {/* Controls */}
      <FlipbookControls
        currentPage={currentPage}
        totalPages={totalPages}
        onPrev={goPrev}
        onNext={goNext}
      />
    </div>
  );
}
