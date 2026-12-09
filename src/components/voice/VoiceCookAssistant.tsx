"use client";

import React, { useState, useCallback, useRef, useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  Mic,
  MicOff,
  Send,
  MessageCircle,
  Timer,
  Play,
  Pause,
  RotateCcw,
  Plus,
  ArrowRight,
  Volume2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useVoiceAssistant } from "@/lib/voice/useVoiceAssistant";
import { speak, stopSpeaking } from "@/lib/voice/speech";
import { parseVoiceInput, type ParsedCommand } from "@/lib/voice/commands";
import { searchRecipes } from "@/lib/search";
import { formatPerServing, formatTotalCost } from "@/lib/currency";
import { getRecipeImage } from "@/lib/media";
import { useLang } from "@/context/LanguageContext";
import type { Recipe } from "@/lib/types";
import VoiceTranscriptPanel, {
  type TranscriptEntry,
} from "./VoiceTranscriptPanel";

type AssistantStatus = "idle" | "listening" | "processing" | "speaking";

const SUGGESTED_COMMANDS_ES = [
  "Buscar lentejas",
  "Léeme los ingredientes",
  "Léeme los pasos",
  "Temporizador 5 minutos",
  "¿Cuánto cuesta?",
  "Qué consejos hay",
];

const SUGGESTED_COMMANDS_EN = [
  "Search lentils",
  "Read ingredients",
  "Read steps",
  "Timer 5 minutes",
  "How much does it cost?",
  "Tips",
];

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function playChime() {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1320, ctx.currentTime + 0.25);
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.6);
  } catch {
    // ignore audio autoplay restrictions
  }
}

export interface VoiceCookAssistantProps {
  activeRecipe?: Recipe;
  onCommand?: (cmd: ParsedCommand) => string | void;
  onSelectRecipe?: (recipe: Recipe) => void;
  onNavigateRecipe?: (slug: string) => void;
  className?: string;
}

export default function VoiceCookAssistant({
  activeRecipe,
  onCommand,
  onSelectRecipe,
  onNavigateRecipe,
  className,
}: VoiceCookAssistantProps) {
  const { lang, isEn } = useLang();
  const speechLang = isEn ? "en-US" : "es-MX";

  const [status, setStatus] = useState<AssistantStatus>("idle");
  const [entries, setEntries] = useState<TranscriptEntry[]>([]);
  const [textInput, setTextInput] = useState("");
  const [searchResults, setSearchResults] = useState<Recipe[]>([]);
  const [lastSpoken, setLastSpoken] = useState<string>("");

  // Live countdown timer state
  const [timerSeconds, setTimerSeconds] = useState<number>(0);
  const [timerInitial, setTimerInitial] = useState<number>(0);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  const entryIdRef = useRef(0);

  const nextId = () => {
    entryIdRef.current += 1;
    return String(entryIdRef.current);
  };

  const addEntry = useCallback((role: "user" | "assistant", text: string) => {
    setEntries((prev) => [
      ...prev,
      { id: nextId(), role, text, timestamp: Date.now() },
    ]);
  }, []);

  // Countdown tick effect
  useEffect(() => {
    if (!timerRunning || timerSeconds <= 0) return;
    const id = setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          playChime();
          const doneMsg = isEn
            ? "Time is up! Your kitchen timer has finished."
            : "¡Tiempo terminado! Tu temporizador de cocina finalizó.";
          addEntry("assistant", doneMsg);
          speak(doneMsg, speechLang);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning, timerSeconds, isEn, addEntry, speechLang]);

  const startCountdown = useCallback((seconds: number) => {
    const safe = Math.max(1, seconds);
    setTimerInitial(safe);
    setTimerSeconds(safe);
    setTimerRunning(true);
  }, []);

  const executeCommand = useCallback(
    (cmd: ParsedCommand) => {
      setStatus("processing");
      addEntry("user", cmd.raw);

      // Allow external parent override/hook
      const externalReply = onCommand?.(cmd);

      if (cmd.action === "stopSpeaking") {
        stopSpeaking();
        setStatus("idle");
        return;
      }

      let response = typeof externalReply === "string" ? externalReply : "";

      if (!response) {
        switch (cmd.action) {
          case "search": {
            const q = cmd.params.query || "";
            const found = searchRecipes(q).map((r) => r.recipe);
            setSearchResults(found);
            if (found.length > 0) {
              const names = found
                .slice(0, 3)
                .map((r) => (isEn ? r.titleEn : r.titleEsMx))
                .join(", ");
              response = isEn
                ? `Found ${found.length} recipe${found.length === 1 ? "" : "s"} for "${q}": ${names}.`
                : `Encontré ${found.length} receta${found.length === 1 ? "" : "s"} para "${q}": ${names}.`;
            } else {
              response = isEn
                ? `No recipes matched "${q}". Try "lentils", "corn", or "eggs".`
                : `No encontré recetas para "${q}". Prueba con "lentejas", "elote" o "huevo".`;
            }
            break;
          }
          case "setTimer": {
            const mins = parseInt(cmd.params.minutes || "5", 10);
            startCountdown(mins * 60);
            response = isEn
              ? `Timer started for ${mins} minute${mins === 1 ? "" : "s"}.`
              : `Temporizador iniciado por ${mins} minuto${mins === 1 ? "" : "s"}.`;
            break;
          }
          case "setTimerSeconds": {
            const secs = parseInt(cmd.params.seconds || "30", 10);
            startCountdown(secs);
            response = isEn
              ? `Timer started for ${secs} seconds.`
              : `Temporizador iniciado por ${secs} segundos.`;
            break;
          }
          case "startTimer": {
            if (timerSeconds > 0) {
              setTimerRunning(true);
              response = isEn ? "Timer resumed." : "Temporizador reanudado.";
            } else {
              startCountdown(300);
              response = isEn
                ? "Started a 5-minute kitchen timer."
                : "Inicié un temporizador de 5 minutos.";
            }
            break;
          }
          case "stopTimer": {
            setTimerRunning(false);
            response = isEn
              ? "Timer paused."
              : "Temporizador detenido.";
            break;
          }
          case "readRecipe": {
            if (activeRecipe) {
              const title = isEn ? activeRecipe.titleEn : activeRecipe.titleEsMx;
              const desc = isEn
                ? activeRecipe.commentaryEn
                : activeRecipe.commentaryEsMx;
              const cost = formatPerServing(activeRecipe, lang);
              response = isEn
                ? `${title}${cost ? ` (${cost})` : ""}. ${desc}`
                : `${title}${cost ? ` (${cost})` : ""}. ${desc}`;
            } else {
              response = isEn
                ? "Select a recipe above so I can read it to you."
                : "Selecciona una receta arriba para leértela.";
            }
            break;
          }
          case "readIngredients": {
            if (activeRecipe) {
              const title = isEn ? activeRecipe.titleEn : activeRecipe.titleEsMx;
              const items = activeRecipe.ingredients
                .map((ing) => (isEn ? ing.originalEn : ing.esMx))
                .join(", ");
              response = isEn
                ? `Ingredients for ${title}: ${items}.`
                : `Ingredientes para ${title}: ${items}.`;
            }
            break;
          }
          case "readSteps": {
            if (activeRecipe) {
              const title = isEn ? activeRecipe.titleEn : activeRecipe.titleEsMx;
              const steps = activeRecipe.steps
                .map(
                  (s) =>
                    `${isEn ? "Step" : "Paso"} ${s.order}: ${
                      isEn ? s.textEn : s.textEsMx
                    }`
                )
                .join(" ");
              response = isEn
                ? `Steps for ${title}. ${steps}`
                : `Pasos para ${title}. ${steps}`;
            }
            break;
          }
          case "readStep": {
            if (activeRecipe) {
              const num = parseInt(cmd.params.stepNumber || "1", 10);
              const step = activeRecipe.steps.find((s) => s.order === num);
              if (step) {
                response = isEn
                  ? `Step ${step.order}: ${step.textEn}`
                  : `Paso ${step.order}: ${step.textEsMx}`;
              } else {
                response = isEn
                  ? `This recipe has ${activeRecipe.steps.length} steps.`
                  : `Esta receta tiene ${activeRecipe.steps.length} pasos.`;
              }
            }
            break;
          }
          case "readTips": {
            if (activeRecipe && activeRecipe.tips.length > 0) {
              const tips = activeRecipe.tips
                .map((t) => (isEn ? t.textEn : t.textEsMx))
                .join(" ");
              response = isEn ? `Kitchen tips: ${tips}` : `Consejos: ${tips}`;
            } else {
              response = isEn
                ? "No extra tips for this recipe."
                : "No hay consejos adicionales para esta receta.";
            }
            break;
          }
          case "readCost": {
            if (activeRecipe) {
              const total = formatTotalCost(activeRecipe, lang);
              const perSrv = formatPerServing(activeRecipe, lang);
              const title = isEn ? activeRecipe.titleEn : activeRecipe.titleEsMx;
              response = isEn
                ? `${title} costs ${total?.primary ?? "about $2 USD"} total (${perSrv ?? "budget friendly"}).`
                : `${title} cuesta ${total?.primary ?? "muy poco"} en total (${perSrv ?? "económica"}).`;
            }
            break;
          }
          case "repeat": {
            response =
              lastSpoken ||
              (isEn
                ? "Nothing to repeat yet. Try asking for ingredients or a timer."
                : "Aún no hay nada que repetir. Pide ingredientes o un temporizador.");
            break;
          }
          case "openRecipe": {
            const target = cmd.params.recipeName || "";
            const found = searchRecipes(target)[0]?.recipe;
            if (found) {
              onSelectRecipe?.(found);
              onNavigateRecipe?.(found.slug);
              response = isEn
                ? `Opening ${found.titleEn}...`
                : `Abriendo ${found.titleEsMx}...`;
            } else {
              response = isEn
                ? `Could not find a recipe named "${target}".`
                : `No encontré una receta llamada "${target}".`;
            }
            break;
          }
          case "enableCookMode": {
            if (activeRecipe) {
              onNavigateRecipe?.(activeRecipe.slug);
              response = isEn
                ? `Opening Cook Mode for ${activeRecipe.titleEn}.`
                : `Abriendo Modo Cocinar para ${activeRecipe.titleEsMx}.`;
            }
            break;
          }
          default:
            response = isEn
              ? "Command recognized."
              : "Comando reconocido.";
        }
      }

      if (response) {
        setLastSpoken(response);
        addEntry("assistant", response);
        setStatus("speaking");
        speak(response, speechLang);
      }

      setStatus("idle");
    },
    [
      activeRecipe,
      addEntry,
      isEn,
      lang,
      lastSpoken,
      onCommand,
      onNavigateRecipe,
      onSelectRecipe,
      speechLang,
      startCountdown,
      timerSeconds,
    ]
  );

  const {
    isListening,
    transcript,
    startListening,
    stopListening,
    isSupported,
  } = useVoiceAssistant({
    lang: speechLang,
    continuous: false,
    onCommand: executeCommand,
  });

  /* eslint-disable react-hooks/set-state-in-effect, react-hooks/exhaustive-deps */
  useEffect(() => {
    if (isListening) {
      setStatus("listening");
    } else if (status === "listening") {
      setStatus("idle");
    }
  }, [isListening]);
  /* eslint-enable react-hooks/set-state-in-effect, react-hooks/exhaustive-deps */

  const submitCommandText = (rawValue: string) => {
    const val = rawValue.trim();
    if (!val) return;
    setTextInput("");

    const parsed = parseVoiceInput(val);
    if (parsed) {
      executeCommand(parsed);
      return;
    }

    // Smart fallback: if the user typed an ingredient or dish name directly (e.g. "lentejas"),
    // run live recipe search instead of returning an error!
    const directMatches = searchRecipes(val);
    if (directMatches.length > 0) {
      executeCommand({
        action: "search",
        params: { query: val },
        raw: val,
      });
      return;
    }

    addEntry("user", val);
    const fallback = isEn
      ? 'I did not recognize that command. Try "Search lentils", "Read ingredients", or "Timer 5 minutes".'
      : 'No entendí el comando. Intenta escribir "Buscar lentejas", "Léeme los ingredientes" o "Temporizador 5 minutos".';
    addEntry("assistant", fallback);
    speak(fallback, speechLang);
  };

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitCommandText(textInput);
  };

  const statusLabel = {
    idle: isEn ? "Ready" : "Listo",
    listening: isEn ? "Listening..." : "Escuchando...",
    processing: isEn ? "Processing..." : "Procesando...",
    speaking: isEn ? "Speaking..." : "Hablando...",
  }[status];

  const statusColor = {
    idle: "#A89B7E",
    listening: "#C4472D",
    processing: "#E9B949",
    speaking: "#5E7C47",
  }[status];

  const suggested = isEn ? SUGGESTED_COMMANDS_EN : SUGGESTED_COMMANDS_ES;

  return (
    <div
      className={cn(
        "flex flex-col rounded-2xl overflow-hidden shadow-lg",
        "bg-[#F8F1E4] border border-[#D4C5A0]",
        className
      )}
    >
      {/* Header */}
      <div
        className="flex items-center gap-3 px-4 py-3.5"
        style={{ backgroundColor: "#7A2E22" }}
      >
        <MessageCircle className="w-5 h-5 text-[#E9B949]" />
        <h2 className="text-base font-semibold text-[#F8F1E4]">
          {isEn ? "Kitchen Voice Assistant" : "Asistente de Cocina"}
        </h2>
        <div className="ml-auto flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: statusColor }}
          />
          <span className="text-xs text-[#F8F1E4]/80">{statusLabel}</span>
        </div>
      </div>

      {/* Live Countdown Timer Widget (appears whenever a timer is active or configured) */}
      <AnimatePresence>
        {(timerSeconds > 0 || timerInitial > 0) && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mx-3 mt-3 rounded-xl bg-[#1F1B16] text-[#FFF8EA] px-4 py-3 flex flex-wrap items-center justify-between gap-3"
            data-testid="live-timer-widget"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#C4472D]/25 flex items-center justify-center text-[#E9B949]">
                <Timer className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-white/55">
                  {isEn ? "Kitchen Timer" : "Temporizador de Cocina"}
                </p>
                <p
                  className="text-2xl font-bold tabular-nums tracking-tight text-[#E9B949]"
                  data-testid="timer-display"
                >
                  {formatClock(timerSeconds)}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#E9B949] text-[#1F1B16] text-xs font-bold hover:bg-[#f2ca6a] transition-colors"
              >
                {timerRunning ? <Pause size={13} /> : <Play size={13} />}
                {timerRunning
                  ? isEn
                    ? "Pause"
                    : "Pausar"
                  : isEn
                    ? "Resume"
                    : "Reanudar"}
              </button>
              <button
                type="button"
                onClick={() => setTimerSeconds((s) => s + 60)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 text-white text-xs hover:bg-white/20 transition-colors"
                aria-label={isEn ? "Add 1 minute" : "Sumar 1 minuto"}
              >
                <Plus size={13} />
                1m
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setTimerSeconds(0);
                  setTimerInitial(0);
                }}
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/10 text-white/75 hover:bg-white/20 hover:text-white transition-colors"
                aria-label={isEn ? "Reset timer" : "Reiniciar temporizador"}
              >
                <RotateCcw size={13} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Transcript */}
      <div className="px-3 pt-3">
        <VoiceTranscriptPanel entries={entries} />
      </div>

      {/* Live Search Result Cards */}
      <AnimatePresence>
        {searchResults.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="px-3 pt-3"
            data-testid="voice-search-results"
          >
            <div className="flex items-center justify-between mb-2 px-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#5E7C47]">
                {isEn
                  ? `${searchResults.length} matching recipe${searchResults.length === 1 ? "" : "s"}`
                  : `${searchResults.length} receta${searchResults.length === 1 ? "" : "s"} encontrada${searchResults.length === 1 ? "" : "s"}`}
              </p>
              <button
                type="button"
                onClick={() => setSearchResults([])}
                className="text-xs text-[#8B7355] hover:text-[#C4472D]"
              >
                {isEn ? "Clear" : "Limpiar"}
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {searchResults.slice(0, 4).map((recipe) => {
                const title = isEn ? recipe.titleEn : recipe.titleEsMx;
                const price = formatPerServing(recipe, lang);
                return (
                  <div
                    key={recipe.slug}
                    className="flex items-center gap-3 p-2.5 rounded-xl bg-white border border-[#EFE2C6] shadow-sm"
                  >
                    <img
                      src={getRecipeImage(recipe)}
                      alt={title}
                      className="w-14 h-14 rounded-lg object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/recetas/${recipe.slug}`}
                        className="text-sm font-bold text-[#1F1B16] hover:text-[#C4472D] line-clamp-1 no-underline"
                      >
                        {title}
                      </Link>
                      {price && (
                        <p className="text-[11px] text-[#5E7C47] font-medium">
                          {price}
                        </p>
                      )}
                      <div className="flex items-center gap-2 mt-1">
                        <button
                          type="button"
                          onClick={() => {
                            onSelectRecipe?.(recipe);
                            addEntry(
                              "assistant",
                              isEn
                                ? `Active recipe switched to ${recipe.titleEn}.`
                                : `Receta activa cambiada a ${recipe.titleEsMx}.`
                            );
                          }}
                          className="text-[11px] font-semibold text-[#7A2E22] hover:underline inline-flex items-center gap-0.5"
                        >
                          <Volume2 size={11} />
                          {isEn ? "Use here" : "Usar aquí"}
                        </button>
                        <span className="text-[#D4C5A0]">·</span>
                        <Link
                          href={`/recetas/${recipe.slug}`}
                          className="text-[11px] font-semibold text-[#C4472D] hover:underline inline-flex items-center gap-0.5 no-underline"
                        >
                          {isEn ? "Open" : "Abrir"}
                          <ArrowRight size={10} />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interim transcript */}
      <AnimatePresence>
        {isListening && transcript && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="px-4 py-2"
          >
            <p className="text-sm italic text-[#8B7355]">
              &ldquo;{transcript}&rdquo;
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mic button + text command input */}
      <div className="flex items-center gap-3 px-4 py-4">
        <div className="relative shrink-0">
          <AnimatePresence>
            {isListening && (
              <motion.span
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1.6, opacity: 0 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "easeOut" }}
                className="absolute inset-0 rounded-full bg-[#C4472D]/25"
              />
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={() => (isListening ? stopListening() : startListening())}
            disabled={!isSupported && status !== "listening"}
            aria-label={
              isListening
                ? isEn
                  ? "Stop listening"
                  : "Dejar de escuchar"
                : isEn
                  ? "Activate microphone"
                  : "Activar micrófono"
            }
            className={cn(
              "relative z-10 flex items-center justify-center w-12 h-12 rounded-full",
              "transition-all duration-200 shadow-md",
              isListening
                ? "bg-[#C4472D] text-white"
                : isSupported
                  ? "bg-[#7A2E22] text-[#F8F1E4] hover:bg-[#5E2219] hover:scale-105"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
            )}
          >
            {isListening ? (
              <MicOff className="w-5 h-5" />
            ) : (
              <Mic className="w-5 h-5" />
            )}
          </button>
        </div>

        <form onSubmit={handleTextSubmit} className="flex-1 flex gap-2">
          <input
            type="text"
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            placeholder={
              isEn
                ? 'Type a command or dish (e.g. "lentils", "timer 5 minutes")...'
                : 'Escribe un comando o platillo (ej. "lentejas", "temporizador 5 minutos")...'
            }
            className={cn(
              "flex-1 px-3.5 py-2.5 rounded-xl text-sm",
              "bg-white border border-[#D4C5A0]",
              "text-[#1F1B16] placeholder:text-[#8B7355]/70",
              "focus:outline-none focus:ring-2 focus:ring-[#C4472D]/40"
            )}
          />
          <button
            type="submit"
            disabled={!textInput.trim()}
            aria-label={isEn ? "Send command" : "Enviar comando"}
            className={cn(
              "flex items-center justify-center w-11 h-11 rounded-xl shrink-0",
              "transition-all duration-200",
              textInput.trim()
                ? "bg-[#C4472D] text-white hover:bg-[#7A2E22]"
                : "bg-[#D4C5A0]/60 text-[#8B7355] cursor-not-allowed"
            )}
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Quick 1-click suggested commands */}
      <div className="px-4 pb-4">
        <p className="text-xs font-medium mb-2 text-[#8B7355]">
          {isEn ? "One-click commands:" : "Comandos rápidos:"}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {suggested.map((cmd) => (
            <button
              type="button"
              key={cmd}
              onClick={() => submitCommandText(cmd)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-medium",
                "bg-white text-[#7A2E22] border border-[#D4C5A0]",
                "hover:bg-[#7A2E22] hover:text-[#FFF8EA] transition-colors"
              )}
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
