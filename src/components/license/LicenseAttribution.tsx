"use client";

import { cn } from "@/lib/utils";
import { useLang } from "@/context/LanguageContext";

interface LicenseAttributionProps {
  size: "compact" | "full";
  className?: string;
}

export default function LicenseAttribution({
  size,
  className,
}: LicenseAttributionProps) {
  const { isEn } = useLang();

  if (size === "compact") {
    return (
      <p
        className={cn(
          "text-xs text-[#1F1B16]/60 leading-relaxed",
          className
        )}
      >
        {isEn ? (
          <>
            Recipes and original text by Leanne Brown. Based on{" "}
            <em>Good and Cheap: Eat Well on $4/Day</em>. Used under{" "}
            <a
              href="https://creativecommons.org/licenses/by-nc-sa/4.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[#C4472D] transition-colors"
            >
              Creative Commons BY-NC-SA 4.0
            </a>
            .
          </>
        ) : (
          <>
            Recetas y texto original por Leanne Brown. Basado en{" "}
            <em>Good and Cheap: Eat Well on $4/Day</em>. Usado bajo{" "}
            <a
              href="https://creativecommons.org/licenses/by-nc-sa/4.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[#C4472D] transition-colors"
            >
              Creative Commons BY-NC-SA 4.0
            </a>
            .
          </>
        )}
      </p>
    );
  }

  return (
    <div className={cn("space-y-3 text-sm text-[#1F1B16]/75 leading-relaxed", className)}>
      {isEn ? (
        <>
          <p>
            The original recipes and text on this site are the work of{" "}
            <strong className="text-[#1F1B16]">Leanne Brown</strong>, adapted from
            her book{" "}
            <em className="text-[#1F1B16]">
              Good and Cheap: Eat Well on $4/Day
            </em>
            .
          </p>
          <p>
            This content is shared under{" "}
            <a
              href="https://creativecommons.org/licenses/by-nc-sa/4.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#C4472D] underline underline-offset-2 hover:text-[#7A2E22] transition-colors"
            >
              Creative Commons Attribution-NonCommercial-ShareAlike 4.0
              International (CC BY-NC-SA 4.0)
            </a>
            .
          </p>
          <p>
            This interactive edition is non-commercial and educational. Any
            redistribution must keep the same license and credit the original
            author.
          </p>
          <p className="text-xs text-[#1F1B16]/55">
            MXN and USD prices are approximate reference conversions and vary by
            city and season.
          </p>
        </>
      ) : (
        <>
          <p>
            Las recetas y el texto original de este sitio son obra de{" "}
            <strong className="text-[#1F1B16]">Leanne Brown</strong>, tomadas de su
            libro{" "}
            <em className="text-[#1F1B16]">
              Good and Cheap: Eat Well on $4/Day
            </em>
            .
          </p>
          <p>
            Este contenido se utiliza bajo la licencia{" "}
            <a
              href="https://creativecommons.org/licenses/by-nc-sa/4.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#C4472D] underline underline-offset-2 hover:text-[#7A2E22] transition-colors"
            >
              Creative Commons Atribución-NoComercial-CompartirIgual 4.0
              Internacional (CC BY-NC-SA 4.0)
            </a>
            .
          </p>
          <p>
            Esta adaptación interactiva es de carácter no comercial y educativo.
            Cualquier redistribución debe mantener la misma licencia y dar
            atribución apropiada a la autora original.
          </p>
          <p className="text-xs text-[#1F1B16]/55">
            Los precios en pesos mexicanos son aproximaciones y pueden variar
            según tu ubicación y temporada.
          </p>
        </>
      )}
    </div>
  );
}
