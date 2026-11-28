import { NextRequest, NextResponse } from "next/server";
import { sampleRecipes } from "@/data/recipes";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") || "").trim().toLowerCase();
  const section = (searchParams.get("section") || "").trim().toLowerCase();
  const slug = (searchParams.get("slug") || "").trim().toLowerCase();

  if (slug) {
    const match = sampleRecipes.find((r) => r.slug.toLowerCase() === slug);
    if (!match) {
      return NextResponse.json({ error: "Recipe not found" }, { status: 404 });
    }
    return NextResponse.json({ recipe: match });
  }

  let list = sampleRecipes;
  if (section) {
    list = list.filter((r) => r.section.toLowerCase() === section);
  }
  if (q) {
    list = list.filter((r) => {
      const hay = [
        r.titleEsMx,
        r.titleEn,
        r.commentaryEsMx,
        r.commentaryEn,
        ...r.ingredients.map((i) => `${i.esMx} ${i.originalEn}`),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }

  return NextResponse.json({
    total: list.length,
    recipes: list.map((r) => ({
      slug: r.slug,
      titleEsMx: r.titleEsMx,
      titleEn: r.titleEn,
      section: r.section,
      costPerServingMxn: r.costPerServingMxn,
      costPerServingUsd: r.costPerServingUsd,
      yieldEsMx: r.yieldEsMx,
      yieldEn: r.yieldEn,
      url: `https://kupuri-recetario-vivo.vercel.app/recetas/${r.slug}`,
    })),
  });
}
