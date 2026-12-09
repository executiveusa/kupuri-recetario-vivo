"use client";

import { useState } from "react";
import Link from "next/link";
import { ChefHat, Utensils } from "lucide-react";
import { getRecipeBySlug } from "@/data/recipes";
import { useLang } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

type DifficultyKey = "all" | "beginner" | "intermediate";

interface TechniqueItem {
  nameEs: string;
  nameEn: string;
  difficulty: "beginner" | "intermediate";
  descEs: string;
  descEn: string;
  recipeSlugs: string[];
}

interface TechniqueGroup {
  categoryEs: string;
  categoryEn: string;
  color: string;
  techniques: TechniqueItem[];
}

const techniqueGroups: TechniqueGroup[] = [
  {
    categoryEs: "Huevos",
    categoryEn: "Eggs",
    color: "#E9B949",
    techniques: [
      {
        nameEs: "Huevos revueltos",
        nameEn: "Soft Scrambling",
        difficulty: "beginner",
        descEs:
          "La base: huevos movidos suavemente en un sartén con mantequilla a fuego medio-bajo.",
        descEn:
          "Gentle folding over medium-low heat with butter for tender, fluffy curds.",
        recipeSlugs: ["tomato-scrambled-eggs"],
      },
      {
        nameEs: "Omelette",
        nameEn: "Classic Omelette",
        difficulty: "intermediate",
        descEs:
          "Huevos batidos cocidos en una capa fina, rellenos y doblados justo antes de cuajar por completo.",
        descEn:
          "Beaten eggs cooked in a thin layer, filled, and folded while still silky.",
        recipeSlugs: ["omelette"],
      },
      {
        nameEs: "Huevo en sándwich y salteado",
        nameEn: "Pan-Fried Egg & Hash",
        difficulty: "beginner",
        descEs:
          "Dorar champiñones antes de integrar el huevo para maximizar textura y sabor.",
        descEn:
          "Browning mushrooms first to build savory depth before pairing with eggs.",
        recipeSlugs: ["egg-sandwich-mushroom-hash"],
      },
    ],
  },
  {
    categoryEs: "Horneado y Masas",
    categoryEn: "Baking & Batters",
    color: "#7A2E22",
    techniques: [
      {
        nameEs: "Hotcakes sin harina refinada",
        nameEn: "Two-Ingredient Pancakes",
        difficulty: "beginner",
        descEs:
          "Machacar plátano maduro e integrar huevo en sartén engrasado a fuego medio.",
        descEn:
          "Mashing ripe banana with eggs and griddling gently over medium heat.",
        recipeSlugs: ["banana-pancakes"],
      },
      {
        nameEs: "Horneado integral y scones",
        nameEn: "Whole-Wheat Baking",
        difficulty: "intermediate",
        descEs:
          "Mezclar secos y húmedos sin sobrebatir para lograr miga suave y dorada.",
        descEn:
          "Combining dry and wet ingredients lightly for tender muffins and scones.",
        recipeSlugs: [
          "whole-wheat-jalapeno-cheddar-scones",
          "chocolate-zucchini-muffins",
          "peanut-butter-jelly-granola-bars",
        ],
      },
    ],
  },
  {
    categoryEs: "Verduras y Asado",
    categoryEn: "Vegetables & Roasting",
    color: "#5E7C47",
    techniques: [
      {
        nameEs: "Sofreír",
        nameEn: "Sautéing",
        difficulty: "beginner",
        descEs:
          "Cocinar verduras en poco aceite a fuego medio-alto, moviéndolas constantemente.",
        descEn:
          "Cooking vegetables in a thin coat of oil over medium-high heat for crisp edges.",
        recipeSlugs: ["tomato-scrambled-eggs", "egg-sandwich-mushroom-hash"],
      },
      {
        nameEs: "Rostizar y gratinar",
        nameEn: "Roasting & Broiling",
        difficulty: "beginner",
        descEs:
          "Usar calor seco intenso para caramelizar verduras, elote o cítricos.",
        descEn:
          "High dry heat to caramelize cauliflower florets, street corn, or citrus.",
        recipeSlugs: [
          "cauliflower-tacos",
          "mexican-street-corn",
          "broiled-grapefruit",
        ],
      },
    ],
  },
  {
    categoryEs: "Sopas y Legumbres",
    categoryEn: "Soups & Legumes",
    color: "#C4472D",
    techniques: [
      {
        nameEs: "Sopas cremosas económicas",
        nameEn: "Creamy Budget Soups",
        difficulty: "beginner",
        descEs:
          "Hervir a fuego lento con aromáticos y licuar parcialmente para dar cuerpo sin crema extra.",
        descEn:
          "Simmering aromatics and partially blending for velvety body without heavy cream.",
        recipeSlugs: ["corn-soup"],
      },
      {
        nameEs: "Cocción de lentejas y especias",
        nameEn: "Simmering Lentils & Spices",
        difficulty: "beginner",
        descEs:
          "Despertar especias en aceite caliente y cocer lentejas hasta obtener un guiso reconfortante.",
        descEn:
          "Blooming spices in warm oil and simmering lentils until rich and tender.",
        recipeSlugs: ["dal"],
      },
    ],
  },
];

export default function TecnicasPage() {
  const { isEn } = useLang();
  const [difficulty, setDifficulty] = useState<DifficultyKey>("all");

  const filterOptions: { key: DifficultyKey; labelEs: string; labelEn: string }[] = [
    { key: "all", labelEs: "Todas", labelEn: "All" },
    { key: "beginner", labelEs: "Principiante", labelEn: "Beginner" },
    { key: "intermediate", labelEs: "Intermedio", labelEn: "Intermediate" },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8EA] pt-8 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-[#7A2E22] text-white flex items-center justify-center">
            <Utensils className="w-5 h-5" />
          </div>
          <h1
            className="text-3xl sm:text-4xl font-bold text-[#1F1B16]"
            style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
          >
            {isEn ? "Cooking Techniques" : "Técnicas de Cocina"}
          </h1>
        </div>
        <p className="text-base sm:text-lg mb-6 text-[#1F1B16]/70">
          {isEn
            ? "Master the foundational skills behind every recipe — tap any dish to practice."
            : "Domina las técnicas fundamentales detrás de cada receta y practícalas directo en la cocina."}
        </p>

        {/* Difficulty Filter */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {filterOptions.map((opt) => (
            <button
              type="button"
              key={opt.key}
              onClick={() => setDifficulty(opt.key)}
              className={cn(
                "px-4 py-1.5 rounded-full text-xs font-semibold transition-all",
                difficulty === opt.key
                  ? "bg-[#1F1B16] text-white shadow-sm"
                  : "bg-[#F8F1E4] text-[#1F1B16]/70 hover:bg-[#EFE2C6]"
              )}
              style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
            >
              {isEn ? opt.labelEn : opt.labelEs}
            </button>
          ))}
        </div>

        <div className="space-y-8">
          {techniqueGroups.map((group) => {
            const visibleTechs = group.techniques.filter(
              (t) => difficulty === "all" || t.difficulty === difficulty
            );
            if (visibleTechs.length === 0) return null;

            return (
              <section key={group.categoryEs}>
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center shadow-sm"
                    style={{ backgroundColor: group.color }}
                  >
                    <ChefHat className="w-5 h-5 text-white" />
                  </div>
                  <h2
                    className="text-xl font-bold text-[#1F1B16]"
                    style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
                  >
                    {isEn ? group.categoryEn : group.categoryEs}
                  </h2>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {visibleTechs.map((tech) => {
                    const isBeginner = tech.difficulty === "beginner";
                    const linkedRecipes = tech.recipeSlugs
                      .map((slug) => getRecipeBySlug(slug))
                      .filter((r): r is NonNullable<typeof r> => Boolean(r));

                    return (
                      <div
                        key={tech.nameEs}
                        className="flex flex-col p-5 rounded-2xl border border-[#EFE2C6] bg-white transition-shadow hover:shadow-md"
                      >
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <h3 className="font-bold text-[#1F1B16]">
                            {isEn ? tech.nameEn : tech.nameEs}
                          </h3>
                          <span
                            className="text-xs px-2.5 py-0.5 rounded-full font-semibold shrink-0"
                            style={{
                              backgroundColor: isBeginner
                                ? "#5E7C4720"
                                : "#E9B94930",
                              color: isBeginner ? "#5E7C47" : "#7A2E22",
                            }}
                          >
                            {isBeginner
                              ? isEn
                                ? "Beginner"
                                : "Principiante"
                              : isEn
                                ? "Intermediate"
                                : "Intermedio"}
                          </span>
                        </div>
                        <p className="text-sm text-[#1F1B16]/70 leading-relaxed mb-4 flex-1">
                          {isEn ? tech.descEn : tech.descEs}
                        </p>

                        {linkedRecipes.length > 0 && (
                          <div className="pt-3 border-t border-[#F8F1E4] flex flex-wrap items-center gap-1.5">
                            <span className="text-[11px] font-medium text-[#8B7355]">
                              {isEn ? "Practice with:" : "Practicar con:"}
                            </span>
                            {linkedRecipes.map((r) => (
                              <Link
                                key={r.slug}
                                href={`/recetas/${r.slug}`}
                                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#F8F1E4] text-[#C4472D] hover:bg-[#C4472D] hover:text-white transition-colors no-underline"
                              >
                                {isEn ? r.titleEn : r.titleEsMx}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
