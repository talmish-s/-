// Synthesized gentle game audio (Web Audio API) and natural English pronunciation (Web Speech API)

export interface VoiceOption {
  uri: string;
  name: string;
  displayName: string;
  lang: string;
  accentLabel: string;
  isHighQuality: boolean;
  score: number;
}

const NOVELTY_VOICE_RE =
  /\b(albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|espeak|fred|good news|hysterical|jester|junior|kathy|organ|pipe organ|ralph|superstar|trinoids|whisper|wobble|zarvox)\b/i;

const PREMIUM_TIER_RE =
  /online\s*\(natural\)|natural|neural|premium|enhanced|siri|wavenet|studio/i;

const GOOGLE_NATURAL_RE = /google\s+(us|uk)\s+english/i;

const WARM_HUMAN_NAMES_RE =
  /\b(ava|emma|jenny|aria|zoe|nicky|samantha|allison|karen|moira|tessa|serena|daniel|martha|arthur|stephanie|joanna|matthew|amy|libby|sonia|michelle|ana|claire|susan|tom|oliver|kate)\b/i;

const ROBOTIC_LEGACY_RE =
  /microsoft\s+(david|zira|mark|george|hazel|heera|ravi)|compact/i;

function getAccentLabel(lang: string): string {
  const normalized = lang.toLowerCase().replace('_', '-');
  if (normalized.startsWith('en-us')) return 'אנגלית אמריקאית';
  if (normalized.startsWith('en-gb')) return 'אנגלית בריטית';
  if (normalized.startsWith('en-au')) return 'אנגלית אוסטרלית';
  if (normalized.startsWith('en-ca')) return 'אנגלית קנדית';
  if (normalized.startsWith('en-ie')) return 'אנגלית אירית';
  if (normalized.startsWith('en-in')) return 'אנגלית הודית';
  if (normalized.startsWith('en-za')) return 'אנגלית דרום-אפריקאית';
  return 'אנגלית';
}

function formatVoiceDisplayName(rawName: string): string {
  return rawName
    .replace(/^Microsoft\s+/i, '')
    .replace(/\s+Online\s*\(Natural\)/i, ' (טבעי)')
    .replace(/\s*\(Enhanced\)/i, ' (משופר)')
    .replace(/\s*\(Premium\)/i, ' (פרימיום)')
    .replace(/\s*-\s*English\s*\([^)]+\)/i, '')
    .replace(/\s*\(English\s*\([^)]+\)\)/i, '')
    .trim();
}

function scoreVoice(voice: SpeechSynthesisVoice): number {
  const name = voice.name || '';
  const lang = (voice.lang || '').toLowerCase().replace('_', '-');

  if (!lang.startsWith('en')) return -1000;
  if (NOVELTY_VOICE_RE.test(name)) return -500;

  let score = 0;

  // Quality tier weighting (biggest impact on human-like sound)
  if (/online\s*\(natural\)|neural/i.test(name)) {
    score += 120;
  } else if (/premium/i.test(name)) {
    score += 110;
  } else if (/enhanced|siri/i.test(name)) {
    score += 95;
  } else if (GOOGLE_NATURAL_RE.test(name)) {
    score += 90;
  } else if (PREMIUM_TIER_RE.test(name)) {
    score += 85;
  }

  // Known warm, kid-friendly human voices
  if (WARM_HUMAN_NAMES_RE.test(name)) {
    score += 35;
  }

  // Cloud / network voices on Chrome/Edge are typically neural & smoother than local legacy voices
  if (!voice.localService && !ROBOTIC_LEGACY_RE.test(name)) {
    score += 18;
  }

  // Penalize older metallic desktop/compact voices
  if (ROBOTIC_LEGACY_RE.test(name)) {
    score -= 40;
  }

  // Mild accent preference for clear standard US/UK English
  if (lang === 'en-us') {
    score += 14;
  } else if (lang === 'en-gb') {
    score += 10;
  } else if (lang === 'en-au' || lang === 'en-ca' || lang === 'en-ie') {
    score += 6;
  }

  // Gentle preference for female/warm default voices for young learners when tied
  if (/female/i.test(name)) {
    score += 4;
  }

  return score;
}

class AudioEngine {
  private ctx: AudioContext | null = null;
  private muted: boolean = false;
  private preferredVoiceURI: string | null = null;
  private cachedVoices: SpeechSynthesisVoice[] = [];
  private voiceListeners: Set<() => void> = new Set();
  private speakTimer: number | null = null;
  private initializedVoices = false;

  constructor() {
    this.initVoices();
  }

  private initVoices(): void {
    if (this.initializedVoices || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    this.initializedVoices = true;

    const refresh = () => {
      try {
        const list = window.speechSynthesis.getVoices();
        if (list.length > 0) {
          this.cachedVoices = list;
          this.voiceListeners.forEach((cb) => cb());
        }
      } catch {
        // Ignore restricted speechSynthesis environments
      }
    };

    refresh();

    if (typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', refresh);
    } else {
      window.speechSynthesis.onvoiceschanged = refresh;
    }

    // Retry briefly for browsers (like iPad Safari) that populate voices asynchronously
    window.setTimeout(refresh, 250);
    window.setTimeout(refresh, 1000);
  }

  public subscribeVoices(listener: () => void): () => void {
    this.initVoices();
    this.voiceListeners.add(listener);
    return () => {
      this.voiceListeners.delete(listener);
    };
  }

  private getRawVoices(): SpeechSynthesisVoice[] {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
    const live = window.speechSynthesis.getVoices();
    if (live.length > 0) {
      this.cachedVoices = live;
    }
    return this.cachedVoices;
  }

  public getAvailableEnglishVoices(): VoiceOption[] {
    const raw = this.getRawVoices().filter((v) =>
      (v.lang || '').toLowerCase().startsWith('en')
    );

    const nonNovelty = raw.filter((v) => !NOVELTY_VOICE_RE.test(v.name || ''));
    const pool = nonNovelty.length > 0 ? nonNovelty : raw;

    const seen = new Set<string>();
    const options: VoiceOption[] = [];

    for (const v of pool) {
      if (seen.has(v.voiceURI)) continue;
      seen.add(v.voiceURI);
      const score = scoreVoice(v);
      const isHighQuality =
        score >= 85 || PREMIUM_TIER_RE.test(v.name) || GOOGLE_NATURAL_RE.test(v.name);

      options.push({
        uri: v.voiceURI,
        name: v.name,
        displayName: formatVoiceDisplayName(v.name),
        lang: v.lang,
        accentLabel: getAccentLabel(v.lang),
        isHighQuality,
        score,
      });
    }

    return options.sort((a, b) => b.score - a.score || a.displayName.localeCompare(b.displayName));
  }

  public setPreferredVoiceURI(uri: string | null): void {
    this.preferredVoiceURI = uri;
  }

  public getPreferredVoiceURI(): string | null {
    return this.preferredVoiceURI;
  }

  public getBestAutoVoice(): SpeechSynthesisVoice | null {
    const raw = this.getRawVoices().filter((v) =>
      (v.lang || '').toLowerCase().startsWith('en')
    );
    if (raw.length === 0) return null;

    let best: SpeechSynthesisVoice = raw[0];
    let bestScore = scoreVoice(best);

    for (let i = 1; i < raw.length; i++) {
      const s = scoreVoice(raw[i]);
      if (s > bestScore) {
        best = raw[i];
        bestScore = s;
      }
    }
    return best;
  }

  public getActiveVoice(): SpeechSynthesisVoice | null {
    const raw = this.getRawVoices();
    if (this.preferredVoiceURI) {
      const exact = raw.find((v) => v.voiceURI === this.preferredVoiceURI);
      if (exact) return exact;
    }
    return this.getBestAutoVoice();
  }

  public getActiveVoiceSummary(): { displayName: string; accentLabel: string } | null {
    const active = this.getActiveVoice();
    if (!active) return null;
    return {
      displayName: formatVoiceDisplayName(active.name),
      accentLabel: getAccentLabel(active.lang),
    };
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (muted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (this.speakTimer !== null) {
        window.clearTimeout(this.speakTimer);
        this.speakTimer = null;
      }
      window.speechSynthesis.cancel();
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.14,
    delay = 0
  ): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playClick(): void {
    this.playTone(540, 0.06, 'triangle', 0.09);
  }

  public playPop(): void {
    this.playTone(680, 0.08, 'sine', 0.11);
  }

  public playCorrect(): void {
    // Cheerful ascending major triad chime
    this.playTone(523.25, 0.14, 'triangle', 0.15, 0);
    this.playTone(659.25, 0.14, 'triangle', 0.15, 0.08);
    this.playTone(783.99, 0.24, 'triangle', 0.16, 0.16);
  }

  public playWrong(): void {
    // Gentle soft low double boop (never harsh for kids)
    this.playTone(290, 0.14, 'sine', 0.12, 0);
    this.playTone(235, 0.2, 'sine', 0.12, 0.1);
  }

  public playMatch(): void {
    this.playTone(587.33, 0.11, 'sine', 0.13, 0);
    this.playTone(880, 0.16, 'sine', 0.14, 0.07);
  }

  public playLessonComplete(): void {
    // Joyful celebratory fanfare
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      this.playTone(freq, idx === notes.length - 1 ? 0.45 : 0.14, 'triangle', 0.16, idx * 0.1);
    });
  }

  public speakEnglish(
    text: string,
    slow = false,
    options?: { voiceURI?: string | null; force?: boolean }
  ): void {
    if (
      (!options?.force && this.muted) ||
      typeof window === 'undefined' ||
      !('speechSynthesis' in window)
    ) {
      return;
    }

    try {
      if (this.speakTimer !== null) {
        window.clearTimeout(this.speakTimer);
        this.speakTimer = null;
      }

      window.speechSynthesis.cancel();

      const triggerSpeak = () => {
        try {
          const utterance = new SpeechSynthesisUtterance(text);
          // Natural 1.0 pitch avoids metallic pitch-shift artifacts on modern neural/human voices
          utterance.pitch = 1.0;
          utterance.rate = slow ? 0.68 : 0.96;
          utterance.volume = 1.0;

          let chosenVoice: SpeechSynthesisVoice | null = null;
          if (options?.voiceURI !== undefined) {
            chosenVoice = options.voiceURI
              ? this.getRawVoices().find((v) => v.voiceURI === options.voiceURI) ??
                this.getBestAutoVoice()
              : this.getBestAutoVoice();
          } else {
            chosenVoice = this.getActiveVoice();
          }

          if (chosenVoice) {
            utterance.voice = chosenVoice;
            utterance.lang = chosenVoice.lang || 'en-US';
          } else {
            utterance.lang = 'en-US';
          }

          window.speechSynthesis.speak(utterance);
        } catch {
          // Gracefully ignore speech synthesis errors in restricted environments
        }
      };

      // Small delay after cancel() prevents Chrome/Safari from occasionally dropping speech on rapid taps
      this.speakTimer = window.setTimeout(triggerSpeak, 35);
    } catch {
      // Gracefully ignore speech synthesis errors in restricted environments
    }
  }
}

export const audioEngine = new AudioEngine();
