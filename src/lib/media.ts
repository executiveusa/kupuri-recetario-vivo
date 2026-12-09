import type { Recipe } from "@/lib/types";

const SLUG_IMAGE_OVERRIDES: Record<string, string> = {
  "banana-pancakes": "/media/recipes/baking.webp",
  dal: "/media/recipes/soups.webp",
};

const SECTION_IMAGE_MAP: Record<string, string> = {
  breakfast: "/media/recipes/breakfast.webp",
  snacks: "/media/recipes/snacks.webp",
  soups: "/media/recipes/soups.webp",
  "main-dishes": "/media/recipes/mains.webp",
  baking: "/media/recipes/baking.webp",
};

/**
 * Resolves the editorial WebP food photography plate for any recipe.
 */
export function getRecipeImage(
  recipe: Pick<Recipe, "slug" | "section" | "heroImageSrc">
): string {
  if (recipe.heroImageSrc) return recipe.heroImageSrc;
  if (SLUG_IMAGE_OVERRIDES[recipe.slug]) return SLUG_IMAGE_OVERRIDES[recipe.slug];
  return SECTION_IMAGE_MAP[recipe.section] ?? "/media/recipes/mains.webp";
}

export function getSectionImage(sectionId: string): string {
  return SECTION_IMAGE_MAP[sectionId] ?? "/media/recipes/mains.webp";
}
