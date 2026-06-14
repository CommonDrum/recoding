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

  private ac?: AudioContext;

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

    // a rising blip on a hit (brighter the longer the streak), a low one on a miss
    if (ok) this.tone(360 + Math.min(streak, 24) * 14, 0.05, 0.07, 'sine');
    else this.tone(140, 0.04, 0.13, 'sine');

    if (np >= code.length) {
      this.stopTimer(); // freeze final wpm
      this.stopped.emit(); // finished → leave focus mode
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

  private tone(freq: number, gain: number, dur: number, type: OscillatorType): void {
    if (this.muted()) return;
    const ac = (this.ac ??= new AudioContext());
    if (ac.state === 'suspended') ac.resume();
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = type;
    o.frequency.value = freq;
    o.connect(g);
    g.connect(ac.destination);
    const t = ac.currentTime;
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.start(t);
    o.stop(t + dur);
  }
}
