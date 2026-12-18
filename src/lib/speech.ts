/* Browser text-to-speech and speech recognition.
   Text-to-speech: Web Speech API (speechSynthesis), free, voice quality depends on the device.
   A recorded audio file can replace it per item later (audioUrl) without code changes.
   Recognition: SpeechRecognition (Chrome, Edge, Safari). Not available in Firefox. */

let voicesReady: Promise<SpeechSynthesisVoice[]> | null = null;

function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return Promise.resolve([]);
  if (!voicesReady) {
    voicesReady = new Promise((resolve) => {
      const v = speechSynthesis.getVoices();
      if (v.length) return resolve(v);
      const done = () => resolve(speechSynthesis.getVoices());
      speechSynthesis.addEventListener("voiceschanged", done, { once: true });
      setTimeout(done, 1500);
    });
  }
  return voicesReady;
}

export function canSpeak() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export async function hasVoiceFor(locale: string) {
  const voices = await loadVoices();
  const lang = locale.split("-")[0];
  return voices.some((v) => v.lang.replace("_", "-").toLowerCase().startsWith(lang));
}

/** Speak text. Resolves true when it finished, false if no voice/support. */
export async function speak(text: string, locale: string, rate = 1): Promise<boolean> {
  if (!canSpeak()) return false;
  const voices = await loadVoices();
  const lang = locale.split("-")[0];
  const voice =
    voices.find((v) => v.lang.replace("_", "-") === locale) ??
    voices.find((v) => v.lang.toLowerCase().startsWith(lang));
  speechSynthesis.cancel();
  return new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = locale;
    u.rate = rate;
    if (voice) u.voice = voice;
    u.onend = () => resolve(true);
    u.onerror = () => resolve(false);
    speechSynthesis.speak(u);
  });
}

type Recognition = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};

export function getRecognition(locale: string): Recognition | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };
  const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
  if (!Ctor) return null;
  const r = new Ctor();
  r.lang = locale;
  r.interimResults = false;
  r.maxAlternatives = 5;
  return r;
}
