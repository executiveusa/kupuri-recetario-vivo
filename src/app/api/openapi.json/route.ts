import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    openapi: "3.1.0",
    info: {
      title: "Recetario Vivo API",
      version: "1.0.0",
      description: "Bilingual Mexican budget-friendly cookbook API for ChatGPT Actions and AI assistants.",
    },
    servers: [{ url: "https://kupuri-recetario-vivo.vercel.app" }],
    paths: {
      "/api/recipes": {
        get: {
          operationId: "searchRecipes",
          summary: "Search recipes by ingredient, keyword, section, or exact slug",
          parameters: [
            { name: "q", in: "query", schema: { type: "string" }, description: "Keyword or ingredient (Spanish or English)" },
            { name: "section", in: "query", schema: { type: "string" }, description: "Section ID (breakfast, snacks, soups, main-dishes, baking)" },
            { name: "slug", in: "query", schema: { type: "string" }, description: "Exact recipe slug to retrieve full ingredients and steps" },
          ],
          responses: {
            "200": {
              description: "Matching recipes or full recipe detail",
            },
          },
        },
      },
    },
  });
}
