"use client";

import React, { useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { useLang } from "@/context/LanguageContext";

export interface TranscriptEntry {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: number;
}

export interface VoiceTranscriptPanelProps {
  entries: TranscriptEntry[];
  className?: string;
}

export default function VoiceTranscriptPanel({
  entries,
  className,
}: VoiceTranscriptPanelProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { isEn } = useLang();

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [entries.length]);

  if (entries.length === 0) {
    return (
      <div
        className={cn(
          "flex items-center justify-center p-4 rounded-xl",
          "bg-white/60 border border-[#EFE2C6] min-h-[120px]",
          className
        )}
      >
        <p className="text-sm italic text-[#8B7355] text-center">
          {isEn
            ? "Your voice history will appear here..."
            : "El historial de voz aparecerá aquí..."}
        </p>
      </div>
    );
  }

  return (
    <div
      ref={scrollRef}
      className={cn(
        "flex flex-col gap-2.5 p-3 rounded-xl overflow-y-auto",
        "bg-white/60 border border-[#EFE2C6] max-h-[300px] min-h-[120px]",
        className
      )}
    >
      {entries.map((entry) => (
        <div
          key={entry.id}
          className={cn(
            "flex flex-col gap-0.5 px-3.5 py-2.5 rounded-xl max-w-[88%] text-sm",
            entry.role === "user"
              ? "self-end bg-[#7A2E22]/10 text-[#1F1B16]"
              : "self-start bg-[#5E7C47]/12 text-[#1F1B16]"
          )}
        >
          <span
            className="text-[11px] font-bold"
            style={{
              color: entry.role === "user" ? "#C4472D" : "#5E7C47",
            }}
          >
            {entry.role === "user"
              ? isEn
                ? "You:"
                : "Tú:"
              : isEn
                ? "Assistant:"
                : "Asistente:"}
          </span>
          <span className="leading-relaxed whitespace-pre-line">{entry.text}</span>
          <span className="text-[10px] self-end mt-0.5 text-[#8B7355]">
            {new Date(entry.timestamp).toLocaleTimeString(
              isEn ? "en-US" : "es-MX",
              {
                hour: "2-digit",
                minute: "2-digit",
              }
            )}
          </span>
        </div>
      ))}
    </div>
  );
}
