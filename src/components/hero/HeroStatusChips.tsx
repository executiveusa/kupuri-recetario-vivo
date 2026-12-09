"use client";

import {
  BookOpen,
  ChefHat,
  Globe,
  Mic,
  UtensilsCrossed,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useLang } from "@/context/LanguageContext";

export default function HeroStatusChips() {
  const { isEn } = useLang();

  const chips = [
    {
      icon: <BookOpen className="w-3.5 h-3.5" />,
      text: isEn ? "Interactive book" : "Libro interactivo",
    },
    {
      icon: <UtensilsCrossed className="w-3.5 h-3.5" />,
      text: isEn ? "12 curated recipes" : "12 recetas curadas",
    },
    {
      icon: <Globe className="w-3.5 h-3.5" />,
      text: isEn ? "Bilingual ES / EN" : "Bilingüe ES / EN",
    },
    {
      icon: <Mic className="w-3.5 h-3.5" />,
      text: isEn ? "Voice assistant" : "Control por voz",
    },
    {
      icon: <ChefHat className="w-3.5 h-3.5" />,
      text: isEn ? "Cook mode" : "Modo cocinar",
    },
  ];

  return (
    <div
      className="flex flex-wrap items-center justify-center gap-2 md:gap-3"
      role="list"
      aria-label={isEn ? "Cookbook highlights" : "Características del recetario"}
    >
      {chips.map((chip) => (
        <div
          key={chip.text}
          role="listitem"
          className={cn(
            "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full",
            "bg-white/8 backdrop-blur-sm border border-white/10",
            "text-white/75 text-xs font-[Lato] font-medium",
            "select-none"
          )}
        >
          {chip.icon}
          <span>{chip.text}</span>
        </div>
      ))}
    </div>
  );
}
