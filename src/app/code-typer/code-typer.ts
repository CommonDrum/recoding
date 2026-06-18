import {
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  input,
  linkedSignal,
  OnDestroy,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { highlightTokens } from '../highlighter';
import { EditorStyle } from '../preferences';

interface Tok {
  ch: string;
  i: number;
}

/**
 * Everything that resets per attempt, kept in one object so the reset lives in
 * exactly one place — the linkedSignal below re-seeds it whenever the snippet
 * changes, and restart() re-seeds it on demand. No more six signals resetting
 * in two different spots (and drifting out of sync).
 */
interface Attempt {
  /** caret index into the source */
  pos: number;
  /** epoch ms of the first keystroke (0 = not started yet) */
  start: number;
  /** consecutive correct keys */
  streak: number;
  /** every real keystroke, including ones later corrected */
  keystrokes: number;
  /** wrong keys, counted even if backspaced away — so accuracy can't be gamed */
  mistakes: number;
  /** per-character verdict: true = correct, false = wrong, undefined = untyped */
  states: (boolean | undefined)[];
}

const blankAttempt = (len: number): Attempt => ({
  pos: 0,
  start: 0,
  streak: 0,
  keystrokes: 0,
  mistakes: 0,
  states: new Array<boolean | undefined>(len).fill(undefined),
});

@Component({
  selector: 'code-typer',
  imports: [MatButtonModule, MatIconModule, MatTooltipModule],
  templateUrl: './code-typer.html',
  styleUrl: './code-typer.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(window:keydown)': 'onKey($event)',
  },
})
export class CodeTyper implements OnDestroy {
  readonly code = input.required<string>();
  readonly filename = input('untitled.ts');
  readonly language = input('plain');
  /** purely cosmetic window chrome around the typing area */
  readonly windowStyle = input<EditorStyle>('macos');
  /** whether there's a further lesson to advance to — shows the "next" control */
  readonly canAdvance = input(false);
  /** when true, indentation after a newline auto-fills instead of being typed */
  readonly skipIndentation = input(true);

  /** fires on the first keystroke of an attempt — parent can enter focus mode */
  readonly started = output<void>();
  /** fires when the attempt ends (completed or reset) — parent can leave focus mode */
  readonly stopped = output<void>();
  /** fires when the typist asks for the next lesson from the finish screen */
  readonly next = output<void>();

  /**
   * The text actually being typed: CRLF-normalised and stripped of trailing blank
   * lines. Everything downstream derives from this rather than code() directly —
   * which is what stops a snippet that ends in "\n" from rendering a phantom,
   * numbered blank line at the bottom.
   */
  protected readonly source = computed(() =>
    this.code().replace(/\r\n/g, '\n').replace(/\n+$/, ''),
  );

  /** one token-type per character, for syntax colouring (indices align with source) */
  protected readonly tokens = computed(() => highlightTokens(this.source(), this.language()));

  /** the whole mutable per-attempt state; auto-resets whenever the source changes */
  private readonly attempt = linkedSignal(() => blankAttempt(this.source().length));

  /** sound preference — deliberately NOT part of the attempt, so it survives resets */
  protected readonly muted = signal(false);

  /** bumped ~twice a second by the timer so wpm stays live between keystrokes */
  private readonly nowTick = signal(0);
  private timer?: ReturnType<typeof setInterval>;

  /** Web Audio handles — created lazily on the first keystroke, reused thereafter */
  private ac?: AudioContext;
  private masterGain?: GainNode;
  private noiseBuf?: AudioBuffer;

  /**
   * True while keys are actively flowing; flips back to false after a short idle
   * so the caret can resume its gentle blink. Bound to `.typing` in the template.
   */
  protected readonly typing = signal(false);
  private idleTimer?: ReturnType<typeof setTimeout>;

  private readonly editorRef = viewChild<ElementRef<HTMLDivElement>>('editor');

  constructor() {
    // after every caret move, keep it comfortably in view with room to read ahead
    afterRenderEffect(() => {
      this.attempt(); // dependency: re-scroll whenever the caret moves
      this.scrollCaretIntoView();
    });
  }

  protected readonly lines = computed<Tok[][]>(() => {
    const code = this.source();
    const lines: Tok[][] = [[]];
    for (let i = 0; i < code.length; i++) {
      lines[lines.length - 1].push({ ch: code[i], i });
      if (code[i] === '\n') lines.push([]);
    }
    lines[lines.length - 1].push({ ch: '', i: code.length }); // slot for the end-of-text caret
    return lines;
  });

  protected readonly correct = computed(
    () => this.attempt().states.filter((s) => s === true).length,
  );

  protected readonly progress = computed(() => {
    const len = this.source().length;
    return len ? this.attempt().pos / len : 0;
  });

  protected readonly finished = computed(() => this.attempt().pos >= this.source().length);
  protected readonly inFlow = computed(() => this.attempt().streak >= 8);
  protected readonly percent = computed(() => Math.round(this.progress() * 100));

  /**
   * Caret line + column in a single pass over the source. Exposed as two thin
   * getters so the status strips keep using caretLine()/caretCol() unchanged.
   */
  private readonly caret = computed(() => {
    const code = this.source();
    const p = this.attempt().pos;
    let line = 0;
    let col = 0;
    for (let i = 0; i < p && i < code.length; i++) {
      if (code[i] === '\n') {
        line++;
        col = 0;
      } else {
        col++;
      }
    }
    return { line, col };
  });
  protected readonly caretLine = computed(() => this.caret().line);
  protected readonly caretCol = computed(() => this.caret().col);

  protected readonly accuracy = computed(() => {
    const { keystrokes, mistakes } = this.attempt();
    return keystrokes ? Math.round(((keystrokes - mistakes) / keystrokes) * 100) : 100;
  });

  protected readonly wpm = computed(() => {
    this.nowTick(); // live dependency: recompute on each timer tick, not just keystrokes
    const start = this.attempt().start;
    if (!start) return 0;
    // net WPM: correctly-typed characters / 5 over elapsed minutes (5 chars ≈ 1 word)
    const mins = (Date.now() - start) / 60000;
    return mins > 0 ? Math.round(this.correct() / 5 / mins) : 0;
  });

  protected display(ch: string): string {
    // newline / end sentinel render as a space — the line numbers convey structure,
    // so no ↵ clutter; the space still gives the caret a slot at line end
    return ch === '\n' || ch === '' ? ' ' : ch;
  }

  /** full class list for a character: syntax token + typing state + caret */
  protected chClass(t: Tok): string {
    const a = this.attempt();
    const cls = ['ch', 'tok-' + (this.tokens()[t.i] ?? 'plain')];
    const st = a.states[t.i];
    if (st === true) cls.push('correct');
    else if (st === false) cls.push('incorrect');
    if (a.pos === t.i) cls.push('caret');
    if (t.ch === '\n') cls.push('nl');
    return cls.join(' ');
  }

  protected restart(): void {
    this.stopTimer();
    this.attempt.set(blankAttempt(this.source().length));
    this.typing.set(false);
    if (this.idleTimer) clearTimeout(this.idleTimer);
    this.stopped.emit();
  }

  protected onKey(e: KeyboardEvent): void {
    if (e.key === 'Escape') {
      this.restart();
      return;
    }

    const code = this.source();
    const a = this.attempt();
    const p = a.pos;

    if (e.key === 'Backspace') {
      if (p > 0) {
        // ctrl/alt + backspace deletes back to the previous word boundary
        const np = e.ctrlKey || e.altKey ? this.wordStart(code, p) : p - 1;
        const states = a.states.slice();
        for (let i = np; i < p; i++) states[i] = undefined;
        // cumulative tallies are intentionally left untouched — you can't erase a mistake
        this.attempt.set({ ...a, pos: np, states, streak: 0 });
        this.markTyping();
      }
      e.preventDefault();
      return;
    }

    let typed: string | null = null;
    if (e.key === 'Enter') typed = '\n';
    else if (e.key === 'Tab') typed = '\t';
    else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) typed = e.key;
    if (typed === null || p >= code.length) return;

    e.preventDefault();
    this.markTyping();

    const first = !a.start;
    if (first) {
      this.started.emit(); // first keystroke → parent enters focus mode
      this.startTimer(); // begin live wpm ticking
    }

    const ok = typed === code[p];
    const states = a.states.slice();
    states[p] = ok;

    // after a newline, optionally auto-fill the indentation so there's no pressure
    // on whitespace. With "skip indentation" off, every space and tab is typed by
    // hand — whitespace is part of the language too.
    let np = p + 1;
    if (this.skipIndentation() && code[p] === '\n') {
      while (np < code.length && (code[np] === ' ' || code[np] === '\t')) {
        states[np] = true;
        np++;
      }
    }

    const streak = ok ? a.streak + 1 : 0;
    this.attempt.set({
      pos: np,
      start: first ? Date.now() : a.start,
      streak,
      keystrokes: a.keystrokes + 1,
      mistakes: a.mistakes + (ok ? 0 : 1),
      states,
    });

    // tactile feedback: a soft mechanical thock on a hit (brighter the longer the
    // streak), a duller thud plus a short haptic buzz on a miss
    if (ok) {
      this.thock(streak);
    } else {
      this.thud();
      this.buzz(12);
    }

    if (np >= code.length) {
      this.stopTimer(); // freeze final wpm
      this.stopped.emit(); // finished → leave focus mode
      this.chime(); // a small, pleasant arpeggio to land the run
      this.buzz([14, 40, 22]);
    }
  }

  /** keep wpm live while typing; stops itself at the finish line or after a reset */
  private startTimer(): void {
    if (this.timer) return;
    this.timer = setInterval(() => {
      this.nowTick.update((v) => v + 1);
      // tear down once the run is done, or if the attempt was reset out from under us
      if (this.finished() || !this.attempt().start) this.stopTimer();
    }, 500);
  }

  private stopTimer(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = undefined;
    }
  }

  ngOnDestroy(): void {
    this.stopTimer();
    if (this.idleTimer) clearTimeout(this.idleTimer);
  }

  /**
   * Scroll the editor so the caret sits ~40% into the viewport on both axes.
   * That keeps the caret rock-steady while text flows underneath it, and always
   * leaves the upcoming words (and lines) visible — a head start for the typist.
   */
  private scrollCaretIntoView(): void {
    const editor = this.editorRef()?.nativeElement;
    if (!editor) return;
    const caret = editor.querySelector('.ch.caret') as HTMLElement | null;
    if (!caret) return;

    const er = editor.getBoundingClientRect();
    const cr = caret.getBoundingClientRect();
    const caretX = cr.left - er.left + editor.scrollLeft;
    const caretY = cr.top - er.top + editor.scrollTop;

    editor.scrollLeft = Math.max(0, caretX - editor.clientWidth * 0.4);
    editor.scrollTop = Math.max(0, caretY - editor.clientHeight * 0.4);
  }

  /** index where the word ending just before `p` begins (skips trailing whitespace first) */
  private wordStart(code: string, p: number): number {
    let i = p;
    while (i > 0 && /\s/.test(code[i - 1])) i--;
    while (i > 0 && /\S/.test(code[i - 1])) i--;
    return i === p ? p - 1 : i; // always delete at least one char
  }

  /** mark a fresh keystroke; the caret holds solid, then blinks again after a beat */
  private markTyping(): void {
    this.typing.set(true);
    if (this.idleTimer) clearTimeout(this.idleTimer);
    this.idleTimer = setTimeout(() => this.typing.set(false), 700);
  }

  // ── audio: a small synthesised "mechanical keyboard" — body + click transient ──

  /** lazily create (and resume) the AudioContext; null when muted or unavailable */
  private ctx(): AudioContext | null {
    if (this.muted()) return null;
    try {
      const ac = (this.ac ??= new AudioContext());
      if (ac.state === 'suspended') void ac.resume();
      return ac;
    } catch {
      return null;
    }
  }

  /** shared output stage so overall loudness lives in one place */
  private master(ac: AudioContext): GainNode {
    if (this.masterGain) return this.masterGain;
    const m = ac.createGain();
    m.gain.value = 0.9;
    m.connect(ac.destination);
    return (this.masterGain = m);
  }

  /** one short white-noise buffer, reused for every click transient */
  private noise(ac: AudioContext): AudioBuffer {
    if (this.noiseBuf) return this.noiseBuf;
    const len = Math.floor(ac.sampleRate * 0.05);
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    return (this.noiseBuf = buf);
  }

  /** a soft mechanical thock: a low triangle body + a band-passed click, brighter with streak */
  private thock(streak: number): void {
    const ac = this.ctx();
    if (!ac) return;
    const t = ac.currentTime;
    const bright = Math.min(streak, 20) / 20; // 0..1

    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(150 + bright * 95, t);
    o.frequency.exponentialRampToValueAtTime(92 + bright * 55, t + 0.06);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.06, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
    o.connect(g).connect(this.master(ac));
    o.start(t);
    o.stop(t + 0.09);

    const n = ac.createBufferSource();
    n.buffer = this.noise(ac);
    const bp = ac.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1700 + bright * 1500;
    bp.Q.value = 0.8;
    const ng = ac.createGain();
    ng.gain.setValueAtTime(0.05 + bright * 0.05, t);
    ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.02);
    n.connect(bp).connect(ng).connect(this.master(ac));
    n.start(t);
    n.stop(t + 0.03);
  }

  /** a duller low thud for a miss — no bright click, so errors sound distinct */
  private thud(): void {
    const ac = this.ctx();
    if (!ac) return;
    const t = ac.currentTime;
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(150, t);
    o.frequency.exponentialRampToValueAtTime(68, t + 0.12);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.07, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    o.connect(g).connect(this.master(ac));
    o.start(t);
    o.stop(t + 0.18);
  }

  /** a short rising arpeggio at the finish line (C major) */
  private chime(): void {
    const ac = this.ctx();
    if (!ac) return;
    const t0 = ac.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
    notes.forEach((f, i) => {
      const t = t0 + i * 0.085;
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = 'triangle';
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.07, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
      o.connect(g).connect(this.master(ac));
      o.start(t);
      o.stop(t + 0.55);
    });
  }

  /** a tiny haptic pulse on devices that support it (mobile); silent when muted */
  private buzz(pattern: number | number[]): void {
    if (this.muted()) return;
    try {
      navigator.vibrate?.(pattern);
    } catch {
      /* vibration unsupported or blocked — ignore */
    }
  }
}
