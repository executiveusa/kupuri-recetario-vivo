/**
 * Browser-native speech synthesis wrapper.
 * Uses the Web Speech API — no external services required.
 */

// eslint-disable-next-line @typescript-eslint/no-unused-vars
let currentUtterance: SpeechSynthesisUtterance | null = null;

/** Speak the given text aloud using the browser's speech synthesis. */
export function speak(text: string, lang = "es-MX"): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

  stop();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  utterance.rate = 0.94;
  utterance.pitch = 1;

  const prefix = lang.toLowerCase().startsWith("en") ? "en" : "es";
  const voices = window.speechSynthesis.getVoices();
  const preferredVoice =
    voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase()) ??
    voices.find((v) => v.lang.toLowerCase().startsWith(prefix));
  if (preferredVoice) {
    utterance.voice = preferredVoice;
  }

  currentUtterance = utterance;
  window.speechSynthesis.speak(utterance);
}

/** Stop any current speech. */
export function stop(): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  currentUtterance = null;
}

export const stopSpeaking = stop;

/** Check if speech synthesis is currently speaking. */
export function isSpeaking(): boolean {
  if (typeof window === "undefined" || !("speechSynthesis" in window))
    return false;
  return window.speechSynthesis.speaking;
}

/** Check if the browser supports speech synthesis. */
export function isSupported(): boolean {
  if (typeof window === "undefined") return false;
  return "speechSynthesis" in window;
}
