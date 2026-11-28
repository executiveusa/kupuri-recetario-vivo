import { NextRequest, NextResponse } from "next/server";
import { sampleRecipes } from "@/data/recipes";

const TOOLS = [
  {
    name: "search_recipes",
    description: "Search bilingual Mexican budget-friendly recipes in Recetario Vivo by ingredient, dish name, or section.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Ingredient or keyword in Spanish or English" },
        section: { type: "string", description: "Optional section: breakfast, snacks, soups, main-dishes, baking" },
      },
    },
  },
  {
    name: "get_recipe",
    description: "Retrieve full bilingual ingredients, MXN/USD cost breakdown, and cooking steps for a recipe by slug.",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string", description: "Recipe slug (e.g. tomato-scrambled-eggs)" },
      },
      required: ["slug"],
    },
  },
];

export async function POST(request: NextRequest) {
  let body: { jsonrpc?: string; id?: string | number | null; method?: string; params?: Record<string, unknown> };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, { status: 400 });
  }

  const id = body.id ?? null;
  const method = body.method;

  if (method === "initialize") {
    return NextResponse.json({
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: "2024-11-05",
        serverInfo: { name: "recetario-vivo-mcp", version: "1.0.0" },
        capabilities: { tools: {} },
      },
    });
  }

  if (method === "tools/list") {
    return NextResponse.json({ jsonrpc: "2.0", id, result: { tools: TOOLS } });
  }

  if (method === "tools/call") {
    const params = body.params || {};
    const name = String(params.name || "");
    const args = (params.arguments || {}) as Record<string, string>;

    if (name === "search_recipes") {
      const q = (args.query || "").trim().toLowerCase();
      const sec = (args.section || "").trim().toLowerCase();
      const hits = sampleRecipes
        .filter((r) => (!sec || r.section.toLowerCase() === sec))
        .filter((r) => {
          if (!q) return true;
          const hay = [r.titleEsMx, r.titleEn, ...r.ingredients.map((i) => `${i.esMx} ${i.originalEn}`)].join(" ").toLowerCase();
          return hay.includes(q);
        })
        .slice(0, 12)
        .map((r) => ({
          slug: r.slug,
          titleEsMx: r.titleEsMx,
          titleEn: r.titleEn,
          costPerServingMxn: r.costPerServingMxn,
          url: `https://kupuri-recetario-vivo.vercel.app/recetas/${r.slug}`,
        }));

      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: { content: [{ type: "text", text: JSON.stringify({ total: hits.length, recipes: hits }, null, 2) }] },
      });
    }

    if (name === "get_recipe") {
      const slug = (args.slug || "").trim().toLowerCase();
      const recipe = sampleRecipes.find((r) => r.slug.toLowerCase() === slug);
      if (!recipe) {
        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          result: { isError: true, content: [{ type: "text", text: `Recipe '${slug}' not found.` }] },
        });
      }
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: { content: [{ type: "text", text: JSON.stringify(recipe, null, 2) }] },
      });
    }

    return NextResponse.json({ jsonrpc: "2.0", id, error: { code: -32601, message: `Unknown tool: ${name}` } }, { status: 404 });
  }

  return NextResponse.json({ jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } }, { status: 404 });
}

export async function GET() {
  return NextResponse.json({
    name: "recetario-vivo-mcp",
    protocol: "MCP JSON-RPC 2.0 over HTTP POST",
    tools: TOOLS.map((t) => t.name),
  });
}
