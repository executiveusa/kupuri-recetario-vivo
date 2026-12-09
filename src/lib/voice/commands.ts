export interface VoiceCommand {
  pattern: RegExp;
  action: string;
  params?: string[];
}

export const voiceCommands: VoiceCommand[] = [
  // Page navigation (ES + EN)
  { pattern: /(?:siguiente\s*p[áa]gina|p[áa]gina\s*siguiente|next\s*page)/i, action: "nextPage" },
  { pattern: /(?:p[áa]gina\s*anterior|anterior\s*p[áa]gina|previous\s*page|prev\s*page)/i, action: "prevPage" },
  { pattern: /(?:ir\s*a\s*(?:la\s*)?p[áa]gina|go\s*to\s*page)\s*(\d+)/i, action: "goToPage", params: ["pageNumber"] },

  // Reading recipe content (ES + EN)
  { pattern: /(?:leer|l[ée]e(?:me)?)\s*(?:la\s*)?receta|read\s*(?:the\s*)?recipe/i, action: "readRecipe" },
  { pattern: /(?:leer|l[ée]e(?:me)?)\s*(?:los\s*)?ingredientes|read\s*(?:the\s*)?ingredients|^ingredientes$|^ingredients$/i, action: "readIngredients" },
  { pattern: /(?:leer|l[ée]e(?:me)?)\s*(?:los\s*)?pasos|read\s*(?:the\s*)?steps|^pasos$|^steps$/i, action: "readSteps" },
  { pattern: /(?:(?:leer|l[ée]e(?:me)?)\s*(?:el\s*)?paso|read\s*step|step)\s*(\d+)/i, action: "readStep", params: ["stepNumber"] },

  // Search (ES + EN)
  { pattern: /(?:buscar?|search(?:\s+for)?|find)\s+(.+)/i, action: "search", params: ["query"] },

  // Timers (ES + EN)
  { pattern: /(?:temporizador|timer)\s*(?:de\s*|for\s*)?(\d+)\s*(?:minutos?|mins?|m)\b/i, action: "setTimer", params: ["minutes"] },
  { pattern: /(?:temporizador|timer)\s*(?:de\s*|for\s*)?(\d+)\s*(?:segundos?|secs?|s)\b/i, action: "setTimerSeconds", params: ["seconds"] },
  { pattern: /(?:iniciar?|start)\s*(?:el\s*|the\s*)?(?:temporizador|timer)/i, action: "startTimer" },
  { pattern: /(?:parar|detener|cancelar|stop|cancel)\s*(?:el\s*|the\s*)?(?:temporizador|timer)/i, action: "stopTimer" },

  // Speech controls (ES + EN)
  { pattern: /(?:parar|detener|callar|silencio|calla(?:te)?|stop|mute|quiet)/i, action: "stopSpeaking" },
  { pattern: /(?:repetir|repeat)/i, action: "repeat" },

  // Navigation & Cook Mode (ES + EN)
  { pattern: /(?:volver\s*(?:al\s*)?inicio|go\s*home)/i, action: "goHome" },
  { pattern: /(?:abrir?|open)\s+(.+)/i, action: "openRecipe", params: ["recipeName"] },
  { pattern: /(?:marcar|tachar)\s*(?:el\s*)?ingrediente\s*(\d+)/i, action: "checkIngredient", params: ["ingredientIndex"] },
  { pattern: /desmarcar\s*(?:el\s*)?ingrediente\s*(\d+)/i, action: "uncheckIngredient", params: ["ingredientIndex"] },
  { pattern: /(?:cu[áa]nto\s*cuesta|precio|costo|cost|price|how\s*much)/i, action: "readCost" },
  { pattern: /(?:qu[ée]\s*)?consejos?|tips?/i, action: "readTips" },
  { pattern: /(?:modo\s*(?:de\s*)?cocina|cook\s*mode)/i, action: "enableCookMode" },
  { pattern: /(?:salir\s*(?:de\s*)?(?:modo\s*)?cocina|exit\s*cook\s*mode)/i, action: "disableCookMode" },
];

export interface ParsedCommand {
  action: string;
  params: Record<string, string>;
  raw: string;
}

export function parseVoiceInput(input: string): ParsedCommand | null {
  const normalized = input.trim().toLowerCase();
  if (!normalized) return null;

  for (const command of voiceCommands) {
    const match = normalized.match(command.pattern);
    if (match) {
      const params: Record<string, string> = {};
      if (command.params) {
        command.params.forEach((paramName, index) => {
          const captureGroup = match[index + 1];
          if (captureGroup) {
            params[paramName] = captureGroup.trim();
          }
        });
      }
      return {
        action: command.action,
        params,
        raw: input,
      };
    }
  }

  return null;
}
