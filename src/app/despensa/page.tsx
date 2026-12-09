"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ShoppingBasket, Check, ArrowRight, RotateCcw } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

interface PantryItem {
  id: string;
  nameEs: string;
  nameEn: string;
  tipEs: string;
  tipEn: string;
  query: string;
}

interface PantryCategory {
  nameEs: string;
  nameEn: string;
  color: string;
  items: PantryItem[];
}

const pantryCategories: PantryCategory[] = [
  {
    nameEs: "Granos y Cereales",
    nameEn: "Grains & Staples",
    color: "#E9B949",
    items: [
      {
        id: "arroz",
        nameEs: "Arroz",
        nameEn: "Rice",
        tipEs: "Compra a granel. Un kilo rinde para muchas comidas.",
        tipEn: "Buy in bulk — one kilo stretches across dozens of meals.",
        query: "arroz",
      },
      {
        id: "frijol",
        nameEs: "Frijol seco",
        nameEn: "Dry Beans",
        tipEs: "Pinto, negro o bayo. Más barato que enlatado.",
        tipEn: "Pinto, black, or bayo — far cheaper cooked from dry.",
        query: "frijol",
      },
      {
        id: "avena",
        nameEs: "Avena",
        nameEn: "Rolled Oats",
        tipEs: "El desayuno más económico y rendidor que existe.",
        tipEn: "One of the most budget-friendly breakfasts and snack bases.",
        query: "avena",
      },
      {
        id: "tortillas",
        nameEs: "Tortillas de maíz",
        nameEn: "Corn Tortillas",
        tipEs: "Base de la alimentación mexicana, ideales para tacos y tostadas.",
        tipEn: "Cornerstone of Mexican cooking for tacos and skillet meals.",
        query: "tacos",
      },
      {
        id: "harina",
        nameEs: "Harina integral o de trigo",
        nameEn: "Whole-Wheat Flour",
        tipEs: "Para scones, muffins, pan y espesar sopas.",
        tipEn: "For scones, muffins, quick breads, and thickening soups.",
        query: "harina",
      },
    ],
  },
  {
    nameEs: "Proteínas Económicas",
    nameEn: "Budget Proteins",
    color: "#C4472D",
    items: [
      {
        id: "huevos",
        nameEs: "Huevos",
        nameEn: "Eggs",
        tipEs: "La proteína más versátil y accesible para cualquier hora.",
        tipEn: "The most versatile, high-value protein for breakfast or dinner.",
        query: "huevo",
      },
      {
        id: "lentejas",
        nameEs: "Lentejas",
        nameEn: "Lentils",
        tipEs: "Proteína vegetal completa que se cocina rápido sin remojo.",
        tipEn: "Complete plant protein that cooks quickly with no soaking.",
        query: "lentejas",
      },
      {
        id: "cacahuate",
        nameEs: "Crema de cacahuate",
        nameEn: "Peanut Butter",
        tipEs: "Energía duradera para barras de granola y desayunos rápidos.",
        tipEn: "Shelf-stable protein for granola bars and quick breakfasts.",
        query: "cacahuate",
      },
      {
        id: "queso",
        nameEs: "Queso fresco o cheddar",
        nameEn: "Fresh or Cheddar Cheese",
        tipEs: "Un poco eleva omelettes, elotes y panadería salada.",
        tipEn: "A small amount elevates omelettes, street corn, and savory bakes.",
        query: "queso",
      },
    ],
  },
  {
    nameEs: "Verduras Básicas",
    nameEn: "Core Produce",
    color: "#5E7C47",
    items: [
      {
        id: "jitomate",
        nameEs: "Jitomate",
        nameEn: "Tomatoes",
        tipEs: "Base de huevos revueltos, salsas y guisos cotidianos.",
        tipEn: "Essential for scrambled eggs, salsas, and everyday stews.",
        query: "jitomate",
      },
      {
        id: "cebolla",
        nameEs: "Cebolla",
        nameEn: "Onions",
        tipEs: "Dura semanas en la alacena. Indispensable en casi todo.",
        tipEn: "Keeps for weeks and anchors nearly every savory dish.",
        query: "cebolla",
      },
      {
        id: "ajo",
        nameEs: "Ajo",
        nameEn: "Garlic",
        tipEs: "Una cabeza de ajo rinde para toda la semana.",
        tipEn: "One head of garlic flavors a full week of cooking.",
        query: "ajo",
      },
      {
        id: "elote",
        nameEs: "Elote",
        nameEn: "Sweet Corn",
        tipEs: "Rinde en sopas cremosas o asado con limón y chile.",
        tipEn: "Shines in golden corn soup or charred street-corn style.",
        query: "elote",
      },
      {
        id: "coliflor",
        nameEs: "Coliflor",
        nameEn: "Cauliflower",
        tipEs: "Rostizada con especias es un relleno espectacular para tacos.",
        tipEn: "Roasted with spices, it makes hearty, crispy tacos.",
        query: "coliflor",
      },
      {
        id: "limon",
        nameEs: "Limón",
        nameEn: "Limes",
        tipEs: "Despierta sopas, tacos, elotes y lentejas al instante.",
        tipEn: "Brightens soups, tacos, street corn, and lentils immediately.",
        query: "limón",
      },
    ],
  },
  {
    nameEs: "Condimentos y Especias",
    nameEn: "Spices & Aromatics",
    color: "#7A2E22",
    items: [
      {
        id: "sal",
        nameEs: "Sal y pimienta",
        nameEn: "Salt & Pepper",
        tipEs: "El condimento fundamental para resaltar cualquier ingrediente.",
        tipEn: "The foundational seasoning that brings every dish into focus.",
        query: "sal",
      },
      {
        id: "mantequilla",
        nameEs: "Mantequilla o aceite",
        nameEn: "Butter or Cooking Oil",
        tipEs: "Para sofreír, dorar y hornear.",
        tipEn: "For sautéing, roasting, and baking.",
        query: "mantequilla",
      },
      {
        id: "comino",
        nameEs: "Comino",
        nameEn: "Cumin",
        tipEs: "Sabor profundo instantáneo para tacos, sopas y dal.",
        tipEn: "Instant earthy warmth for tacos, soups, and lentil dal.",
        query: "comino",
      },
      {
        id: "canela",
        nameEs: "Canela",
        nameEn: "Cinnamon",
        tipEs: "Ideal para toronja gratinada, hotcakes y horneado.",
        tipEn: "Perfect for broiled grapefruit, pancakes, and baking.",
        query: "canela",
      },
    ],
  },
];

const STORAGE_KEY = "rv-pantry-checked";

export default function DespensaPage() {
  const { isEn } = useLang();
  const [checked, setChecked] = useState<Set<string>>(new Set());

  const totalItems = pantryCategories.reduce(
    (sum, cat) => sum + cat.items.length,
    0
  );

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setChecked(new Set(parsed));
        }
      }
    } catch {
      // ignore
    }
  }, []);

  const toggleItem = (id: string) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const resetChecklist = () => {
    setChecked(new Set());
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const progressPct = Math.round((checked.size / totalItems) * 100);

  return (
    <div className="min-h-screen bg-[#FFF8EA] pt-8 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-[#B8841E] text-white flex items-center justify-center">
            <ShoppingBasket className="w-5 h-5" />
          </div>
          <h1
            className="text-3xl sm:text-4xl font-bold text-[#1F1B16]"
            style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
          >
            {isEn ? "Essential Pantry" : "Despensa Básica"}
          </h1>
        </div>
        <p className="text-base sm:text-lg mb-4 text-[#1F1B16]/70">
          {isEn
            ? "Check off what you already have and jump straight to recipes that use each staple."
            : "Marca lo que ya tienes en casa y salta directo a las recetas que aprovechan cada básico."}
        </p>

        {/* Budget note + Progress Bar */}
        <div className="mb-8 p-5 rounded-2xl bg-[#F8F1E4] border border-[#EFE2C6] space-y-4">
          <p className="text-xs sm:text-sm text-[#7A2E22]">
            {isEn
              ? "Approximate conversion of the original US$4/day budget (~$70 MXN). Actual market prices vary by city and season."
              : "Conversión aproximada del presupuesto original de US$4 al día (~$70 MXN). Los precios reales varían por ciudad y temporada."}
          </p>

          <div>
            <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
              <span className="text-[#1F1B16]">
                {isEn ? "Pantry stocked:" : "Despensa lista:"}{" "}
                <span className="text-[#5E7C47]">
                  {checked.size} / {totalItems} ({progressPct}%)
                </span>
              </span>
              {checked.size > 0 && (
                <button
                  type="button"
                  onClick={resetChecklist}
                  className="inline-flex items-center gap-1 text-[#8B7355] hover:text-[#C4472D] transition-colors"
                >
                  <RotateCcw size={12} />
                  {isEn ? "Reset" : "Reiniciar"}
                </button>
              )}
            </div>
            <div className="w-full h-2.5 rounded-full bg-white overflow-hidden border border-[#EFE2C6]">
              <div
                className="h-full rounded-full bg-[#5E7C47] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {pantryCategories.map((cat) => (
            <section key={cat.nameEs}>
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center shadow-sm"
                  style={{ backgroundColor: cat.color }}
                >
                  <ShoppingBasket className="w-5 h-5 text-white" />
                </div>
                <h2
                  className="text-xl font-bold text-[#1F1B16]"
                  style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
                >
                  {isEn ? cat.nameEn : cat.nameEs}
                </h2>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {cat.items.map((item) => {
                  const isChecked = checked.has(item.id);
                  return (
                    <div
                      key={item.id}
                      className={cn(
                        "flex flex-col p-4 rounded-xl border transition-all",
                        isChecked
                          ? "bg-[#5E7C47]/8 border-[#5E7C47]/35"
                          : "bg-white border-[#EFE2C6] hover:shadow-sm"
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <button
                          type="button"
                          onClick={() => toggleItem(item.id)}
                          aria-pressed={isChecked}
                          aria-label={
                            isEn
                              ? `Toggle ${item.nameEn}`
                              : `Marcar ${item.nameEs}`
                          }
                          className={cn(
                            "mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 transition-colors",
                            isChecked
                              ? "bg-[#5E7C47] border-[#5E7C47] text-white"
                              : "border-[#D4C5A0] bg-white hover:border-[#5E7C47]"
                          )}
                        >
                          {isChecked && <Check size={12} />}
                        </button>
                        <div className="flex-1 min-w-0">
                          <h3
                            className={cn(
                              "font-bold text-sm mb-1 transition-colors",
                              isChecked
                                ? "line-through text-[#1F1B16]/45"
                                : "text-[#1F1B16]"
                            )}
                          >
                            {isEn ? item.nameEn : item.nameEs}
                          </h3>
                          <p className="text-xs text-[#1F1B16]/70 leading-relaxed">
                            {isEn ? item.tipEn : item.tipEs}
                          </p>
                        </div>
                      </div>

                      <div className="mt-3 pt-2.5 border-t border-[#F8F1E4] flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => toggleItem(item.id)}
                          className="text-[11px] font-semibold text-[#5E7C47] hover:underline"
                        >
                          {isChecked
                            ? isEn
                              ? "In my pantry"
                              : "Ya lo tengo"
                            : isEn
                              ? "Mark stocked"
                              : "Marcar listo"}
                        </button>
                        <Link
                          href={`/recetas?q=${encodeURIComponent(item.query)}`}
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#C4472D] hover:text-[#7A2E22] no-underline"
                        >
                          {isEn ? "Find recipes" : "Ver recetas"}
                          <ArrowRight size={11} />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
