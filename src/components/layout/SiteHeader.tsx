"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  BookOpen,
  ChefHat,
  Mic,
  Leaf,
  ShoppingBasket,
  Utensils,
  Info,
  Home,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useLang } from "@/context/LanguageContext";

const navLinks = [
  { href: "/libro", labelEs: "Libro", labelEn: "Book", icon: BookOpen },
  { href: "/recetas", labelEs: "Recetas", labelEn: "Recipes", icon: ChefHat },
  { href: "/ingredientes", labelEs: "Ingredientes", labelEn: "Ingredients", icon: Leaf },
  { href: "/tecnicas", labelEs: "Técnicas", labelEn: "Techniques", icon: Utensils },
  { href: "/despensa", labelEs: "Despensa", labelEn: "Pantry", icon: ShoppingBasket },
  { href: "/voz", labelEs: "Voz", labelEn: "Voice", icon: Mic },
  { href: "/acerca", labelEs: "Acerca", labelEn: "About", icon: Info },
];

export default function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { lang, setLang, isEn } = useLang();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-[#050505]/95 backdrop-blur-md shadow-lg"
            : "bg-[#050505]"
        )}
      >
        <nav className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center gap-2 text-white no-underline shrink-0"
          >
            <span
              className="text-base sm:text-lg font-bold tracking-[0.18em] sm:tracking-[0.2em] uppercase transition-colors group-hover:text-[#E9B949]"
              style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
            >
              Recetario Vivo
            </span>
          </Link>

          {/* Desktop nav + Language toggle */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href || pathname.startsWith(link.href + "/");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative px-3 py-2 text-sm font-medium tracking-wide transition-colors no-underline",
                    isActive
                      ? "text-[#E9B949]"
                      : "text-white/75 hover:text-white"
                  )}
                  style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
                >
                  {isEn ? link.labelEn : link.labelEs}
                  {isActive && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#E9B949] rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}

            {/* ES | EN switcher */}
            <div
              className="ml-3 flex items-center rounded-full border border-white/15 bg-white/5 p-0.5"
              role="group"
              aria-label={isEn ? "Language switcher" : "Selector de idioma"}
            >
              <button
                type="button"
                onClick={() => setLang("es")}
                aria-pressed={lang === "es"}
                className={cn(
                  "px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wider transition-colors",
                  lang === "es"
                    ? "bg-[#E9B949] text-[#050505]"
                    : "text-white/65 hover:text-white"
                )}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
                className={cn(
                  "px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wider transition-colors",
                  lang === "en"
                    ? "bg-[#E9B949] text-[#050505]"
                    : "text-white/65 hover:text-white"
                )}
              >
                EN
              </button>
            </div>
          </div>

          {/* Mobile right controls: compact ES|EN + hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <div
              className="flex items-center rounded-full border border-white/15 bg-white/5 p-0.5"
              role="group"
              aria-label={isEn ? "Language switcher" : "Selector de idioma"}
            >
              <button
                type="button"
                onClick={() => setLang("es")}
                aria-pressed={lang === "es"}
                className={cn(
                  "px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider transition-colors",
                  lang === "es"
                    ? "bg-[#E9B949] text-[#050505]"
                    : "text-white/65"
                )}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
                className={cn(
                  "px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider transition-colors",
                  lang === "en"
                    ? "bg-[#E9B949] text-[#050505]"
                    : "text-white/65"
                )}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex items-center justify-center w-10 h-10 text-white hover:text-[#E9B949] transition-colors"
              aria-label={
                mobileOpen
                  ? isEn
                    ? "Close menu"
                    : "Cerrar menú"
                  : isEn
                    ? "Open menu"
                    : "Abrir menú"
              }
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile slide-out sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
              onClick={() => setMobileOpen(false)}
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-[#050505] shadow-2xl md:hidden flex flex-col"
            >
              <div className="flex items-center justify-between p-4 border-b border-white/10">
                <span
                  className="text-sm font-bold tracking-[0.2em] uppercase text-[#E9B949]"
                  style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
                >
                  {isEn ? "Menu" : "Menú"}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center w-10 h-10 text-white/70 hover:text-white transition-colors"
                  aria-label={isEn ? "Close menu" : "Cerrar menú"}
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex flex-col py-4 flex-1 overflow-y-auto">
                <Link
                  href="/"
                  className={cn(
                    "flex items-center gap-3 px-6 py-3 text-sm font-medium transition-colors no-underline",
                    pathname === "/"
                      ? "text-[#E9B949] bg-white/5"
                      : "text-white/75 hover:text-white hover:bg-white/5"
                  )}
                  style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
                >
                  <Home size={18} />
                  {isEn ? "Home" : "Inicio"}
                </Link>
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  const isActive =
                    pathname === link.href || pathname.startsWith(link.href + "/");
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        "flex items-center gap-3 px-6 py-3 text-sm font-medium transition-colors no-underline",
                        isActive
                          ? "text-[#E9B949] bg-white/5"
                          : "text-white/75 hover:text-white hover:bg-white/5"
                      )}
                      style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
                    >
                      <Icon size={18} />
                      {isEn ? link.labelEn : link.labelEs}
                    </Link>
                  );
                })}
              </div>

              <div className="p-6 border-t border-white/10">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-white/50">
                    {isEn ? "Language" : "Idioma"}
                  </span>
                  <div className="flex items-center rounded-full border border-white/15 bg-white/5 p-0.5">
                    <button
                      type="button"
                      onClick={() => setLang("es")}
                      className={cn(
                        "px-2.5 py-0.5 rounded-full text-[11px] font-bold transition-colors",
                        lang === "es"
                          ? "bg-[#E9B949] text-[#050505]"
                          : "text-white/65"
                      )}
                    >
                      ES
                    </button>
                    <button
                      type="button"
                      onClick={() => setLang("en")}
                      className={cn(
                        "px-2.5 py-0.5 rounded-full text-[11px] font-bold transition-colors",
                        lang === "en"
                          ? "bg-[#E9B949] text-[#050505]"
                          : "text-white/65"
                      )}
                    >
                      EN
                    </button>
                  </div>
                </div>
                <p className="text-[10px] text-white/35 leading-relaxed">
                  {isEn
                    ? "Based on Good and Cheap by Leanne Brown. CC BY-NC-SA 4.0."
                    : "Basado en Good and Cheap de Leanne Brown. CC BY-NC-SA 4.0."}
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Spacer to prevent content from going under fixed header */}
      <div className="h-14" />
    </>
  );
}
