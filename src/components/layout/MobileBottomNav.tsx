"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BookOpen, ChefHat, Mic } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLang } from "@/context/LanguageContext";

const bottomNavItems = [
  { href: "/", labelEs: "Inicio", labelEn: "Home", icon: Home },
  { href: "/libro", labelEs: "Libro", labelEn: "Book", icon: BookOpen },
  { href: "/recetas", labelEs: "Recetas", labelEn: "Recipes", icon: ChefHat },
  { href: "/voz", labelEs: "Voz", labelEn: "Voice", icon: Mic },
];

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { isEn } = useLang();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white/95 backdrop-blur-md border-t border-[#EFE2C6] shadow-[0_-2px_10px_rgba(0,0,0,0.06)]">
      <div className="flex items-center justify-around h-16 px-2">
        {bottomNavItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href || pathname.startsWith(item.href + "/");

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-0.5 w-16 h-full no-underline transition-colors",
                isActive
                  ? "text-[#C4472D]"
                  : "text-[#1F1B16]/45 hover:text-[#1F1B16]/75"
              )}
            >
              <Icon size={20} strokeWidth={isActive ? 2.5 : 1.8} />
              <span
                className={cn(
                  "text-[10px] font-medium tracking-wide",
                  isActive && "font-bold"
                )}
                style={{ fontFamily: "var(--font-raleway), Raleway, sans-serif" }}
              >
                {isEn ? item.labelEn : item.labelEs}
              </span>
            </Link>
          );
        })}
      </div>
      <div className="h-[env(safe-area-inset-bottom,0px)] bg-white/95" />
    </nav>
  );
}
