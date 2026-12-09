import type { Recipe } from "@/lib/types";
import type { AppLang } from "@/context/LanguageContext";

export const USD_TO_MXN_SNAPSHOT = 17.6139;
export const ORIGINAL_DAILY_BUDGET_USD = 4;
export const ORIGINAL_DAILY_BUDGET_MXN = 70.4556;
export const DISPLAY_DAILY_BUDGET_MXN = 70;
export const SAFE_DAILY_BUDGET_COPY = "menos de 80 pesos al día";

export function usdToMxn(usd: number): number {
  return Math.round(usd * USD_TO_MXN_SNAPSHOT * 100) / 100;
}

export function formatMxn(amount: number): string {
  return `$${amount.toFixed(0)} MXN`;
}

/**
 * Extracts a clean numeric string (e.g. "13" or "0.75") from raw price strings
 * such as "$13 MXN", "$0.75", "26", etc., preventing double "$" or "MXN" prefixes.
 */
export function extractNumericPrice(raw?: string): string | null {
  if (!raw) return null;
  const match = raw.match(/\d+(?:\.\d+)?/);
  return match ? match[0] : null;
}

/**
 * Formats per-serving price cleanly without double currency symbols.
 * ES: "$13 MXN / porción"
 * EN: "$0.75 USD / serving"
 */
export function formatPerServing(
  recipe: Pick<Recipe, "costPerServingMxn" | "costPerServingUsd">,
  lang: AppLang = "es"
): string | null {
  if (lang === "en") {
    const usd = extractNumericPrice(recipe.costPerServingUsd);
    if (usd) return `$${usd} USD / serving`;
    const mxn = extractNumericPrice(recipe.costPerServingMxn);
    return mxn ? `$${mxn} MXN / serving` : null;
  }

  const mxn = extractNumericPrice(recipe.costPerServingMxn);
  if (mxn) return `$${mxn} MXN / porción`;
  const usd = extractNumericPrice(recipe.costPerServingUsd);
  return usd ? `$${usd} USD / porción` : null;
}

/**
 * Compact per-serving badge for cards/flipbook.
 * ES: "$13 MXN"
 * EN: "$0.75 USD"
 */
export function formatPerServingCompact(
  recipe: Pick<Recipe, "costPerServingMxn" | "costPerServingUsd">,
  lang: AppLang = "es"
): string | null {
  if (lang === "en") {
    const usd = extractNumericPrice(recipe.costPerServingUsd);
    return usd ? `$${usd} USD` : null;
  }
  const mxn = extractNumericPrice(recipe.costPerServingMxn);
  return mxn ? `$${mxn} MXN` : null;
}

/**
 * Formats total recipe cost with primary & secondary reference currency.
 * ES: { primary: "$26 MXN", secondary: "aprox. $1.50 USD" }
 * EN: { primary: "$1.50 USD", secondary: "~$26 MXN" }
 */
export function formatTotalCost(
  recipe: Pick<Recipe, "totalCostMxn" | "totalCostUsd">,
  lang: AppLang = "es"
): { primary: string; secondary: string | null } | null {
  const mxn = extractNumericPrice(recipe.totalCostMxn);
  const usd = extractNumericPrice(recipe.totalCostUsd);

  if (lang === "en") {
    if (!usd && !mxn) return null;
    return {
      primary: usd ? `$${usd} USD` : `$${mxn} MXN`,
      secondary: usd && mxn ? `~$${mxn} MXN` : null,
    };
  }

  if (!mxn && !usd) return null;
  return {
    primary: mxn ? `$${mxn} MXN` : `$${usd} USD`,
    secondary: mxn && usd ? `aprox. $${usd} USD` : null,
  };
}
