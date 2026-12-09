"use client";

import Link from "next/link";
import LicenseAttribution from "@/components/license/LicenseAttribution";
import { useLang } from "@/context/LanguageContext";

export default function SiteFooter() {
  const { isEn } = useLang();

  return (
    <footer className="bg-[#F8F1E4] border-t border-[#EFE2C6]">
      <div className="mx-auto max-w-5xl px-6 py-12 sm:px-8">
        <div className="flex flex-col items-center gap-6 text-center">
          {/* Logo mark */}
          <div className="flex flex-col items-center gap-2">
            <span
              className="text-sm font-bold tracking-[0.25em] uppercase text-[#1F1B16]/50"
              style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
            >
              Recetario Vivo
            </span>
            <div className="w-12 h-px bg-[#1F1B16]/15" />
          </div>

          {/* Attribution */}
          <div className="max-w-lg">
            <LicenseAttribution size="compact" className="text-center" />
          </div>

          {/* Footer links */}
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs">
            <Link
              href="/recetas"
              className="text-[#1F1B16]/60 hover:text-[#C4472D] transition-colors no-underline"
              style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
            >
              {isEn ? "Recipes" : "Recetas"}
            </Link>
            <span className="text-[#1F1B16]/20">·</span>
            <Link
              href="/libro"
              className="text-[#1F1B16]/60 hover:text-[#C4472D] transition-colors no-underline"
              style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
            >
              {isEn ? "Interactive Book" : "Libro Interactivo"}
            </Link>
            <span className="text-[#1F1B16]/20">·</span>
            <Link
              href="/acerca"
              className="text-[#1F1B16]/60 hover:text-[#C4472D] transition-colors no-underline"
              style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
            >
              {isEn ? "About the Project" : "Acerca del Proyecto"}
            </Link>
            <span className="text-[#1F1B16]/20">·</span>
            <a
              href="https://creativecommons.org/licenses/by-nc-sa/4.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1F1B16]/60 hover:text-[#C4472D] transition-colors no-underline"
              style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
            >
              CC BY-NC-SA 4.0
            </a>
          </div>

          <p className="text-[11px] text-[#1F1B16]/45">
            {isEn
              ? "Crafted by KUPURI Media · Interactive Culinary Edition"
              : "Desarrollado por KUPURI Media · Edición Culinaria Interactiva"}
          </p>
        </div>
      </div>
    </footer>
  );
}
