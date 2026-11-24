const STORAGE_KEY = 'hud-audio-enabled';
const HOVER_COOLDOWN_MS = 70;

let audioCtx: AudioContext | null = null;
let audioEnabled = false;
let globalListenersBound = false;
let lastHoverTime = 0;
let lastHoveredTarget: Element | null = null;

function readStoredPreference(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

function writeStoredPreference(enabled: boolean): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, enabled ? 'true' : 'false');
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') {
    return null;
  }

  if (!audioCtx) {
    const AudioCtx =
      window.AudioContext ??
      (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) {
      return null;
    }
    audioCtx = new AudioCtx();
  }

  if (audioCtx.state === 'suspended') {
    void audioCtx.resume().catch(() => { });
  }

  return audioCtx;
}

/**
 * Plays a short two-tone mechanical relay chime when enabling HUD audio.
 */
export function playToggleOn(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.055, now);
  master.connect(ctx.destination);

  const osc1 = ctx.createOscillator();
  const gain1 = ctx.createGain();
  osc1.type = 'triangle';
  osc1.frequency.setValueAtTime(440, now);
  osc1.frequency.exponentialRampToValueAtTime(660, now + 0.06);
  gain1.gain.setValueAtTime(0.001, now);
  gain1.gain.exponentialRampToValueAtTime(1, now + 0.01);
  gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
  osc1.connect(gain1);
  gain1.connect(master);
  osc1.start(now);
  osc1.stop(now + 0.095);

  const osc2 = ctx.createOscillator();
  const gain2 = ctx.createGain();
  osc2.type = 'sine';
  osc2.frequency.setValueAtTime(880, now + 0.045);
  gain2.gain.setValueAtTime(0.001, now + 0.045);
  gain2.gain.exponentialRampToValueAtTime(0.85, now + 0.055);
  gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
  osc2.connect(gain2);
  gain2.connect(master);
  osc2.start(now + 0.045);
  osc2.stop(now + 0.145);
}

/**
 * Plays a subtle low-pass power-down tick when muting HUD audio.
 */
export function playToggleOff(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(380, now);
  osc.frequency.exponentialRampToValueAtTime(160, now + 0.075);

  gain.gain.setValueAtTime(0.045, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.085);
}

/**
 * Plays a crisp micro-switch click for HUD interactive controls.
 */
export function playClick(): void {
  if (!audioEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(920, now);
  osc.frequency.exponentialRampToValueAtTime(280, now + 0.032);

  gain.gain.setValueAtTime(0.035, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.04);
}

/**
 * Plays an ultra-subtle metallic tick on hover when audio is active and unlocked.
 */
export function playHover(): void {
  if (!audioEnabled || !audioCtx || audioCtx.state !== 'running') return;

  const nowMs = performance.now();
  if (nowMs - lastHoverTime < HOVER_COOLDOWN_MS) return;
  lastHoverTime = nowMs;

  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(1240, now);
  osc.frequency.exponentialRampToValueAtTime(860, now + 0.018);

  gain.gain.setValueAtTime(0.015, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.02);

  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + 0.024);
}

function syncAudioUI(root: Document | HTMLElement = document): void {
  const toggles = root.querySelectorAll<HTMLButtonElement>('[data-audio-toggle]');
  for (const toggle of toggles) {
    toggle.setAttribute('aria-pressed', audioEnabled ? 'true' : 'false');

    const stateEl = toggle.querySelector<HTMLElement>('[data-audio-state]');
    if (stateEl) {
      stateEl.textContent = audioEnabled ? 'ON' : 'OFF';
      stateEl.classList.toggle('text-cyan', audioEnabled);
      stateEl.classList.toggle('text-bone', !audioEnabled);
    }

    const dotEl = toggle.querySelector<HTMLElement>('[data-audio-dot]');
    if (dotEl) {
      dotEl.classList.toggle('bg-cyan', audioEnabled);
      dotEl.classList.toggle('shadow-[0_0_8px_var(--accent-cyan)]', audioEnabled);
      dotEl.classList.toggle('bg-muted/60', !audioEnabled);
    }
  }

  const footerStates = root.querySelectorAll<HTMLElement>('[data-audio-footer-state]');
  for (const el of footerStates) {
    el.textContent = audioEnabled ? 'ON' : 'OFF';
    el.classList.toggle('text-cyan', audioEnabled);
  }

  const footerDots = root.querySelectorAll<HTMLElement>('[data-audio-footer-dot]');
  for (const dot of footerDots) {
    dot.classList.toggle('bg-cyan', audioEnabled);
    dot.classList.toggle('shadow-[0_0_6px_var(--accent-cyan)]', audioEnabled);
    dot.classList.toggle('bg-muted/60', !audioEnabled);
  }
}

function bindGlobalSfxListeners(): void {
  if (globalListenersBound) return;
  globalListenersBound = true;

  document.addEventListener(
    'click',
    (event) => {
      if (!audioEnabled) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest('[data-audio-toggle]')) return;
      if (target.closest('a, button')) {
        playClick();
      }
    },
    { passive: true },
  );

  document.addEventListener(
    'mouseover',
    (event) => {
      if (!audioEnabled) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const interactive = target.closest('a, button');
      if (!interactive) {
        lastHoveredTarget = null;
        return;
      }
      if (interactive !== lastHoveredTarget) {
        lastHoveredTarget = interactive;
        playHover();
      }
    },
    { passive: true },
  );
}

/**
 * Initializes the HUD audio toggle state, persists preference in localStorage,
 * and binds synthesized Web Audio SFX without triggering autoplay.
 * Safe to call on initial load and Astro ClientRouter `astro:page-load`.
 */
export function initHudAudio(root: Document | HTMLElement = document): void {
  audioEnabled = readStoredPreference();
  syncAudioUI(root);
  bindGlobalSfxListeners();

  const toggles = root.querySelectorAll<HTMLButtonElement>('[data-audio-toggle]');
  for (const toggle of toggles) {
    if (toggle.dataset.audioBound === 'true') {
      continue;
    }
    toggle.dataset.audioBound = 'true';

    toggle.addEventListener('click', () => {
      audioEnabled = !audioEnabled;
      writeStoredPreference(audioEnabled);
      syncAudioUI(document);

      if (audioEnabled) {
        playToggleOn();
      } else {
        playToggleOff();
      }
    });
  }
}
