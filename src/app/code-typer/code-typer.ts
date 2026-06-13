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

  /** fires on the first keystroke of an attempt — parent can enter focus mode */
  readonly started = output<void>();
  /** fires when the attempt ends (completed or reset) — parent can leave focus mode */
  readonly stopped = output<void>();

  /** one token-type per character, for syntax colouring */
  protected readonly tokens = computed(() => highlightTokens(this.code(), this.language()));

  // these reset automatically whenever the `code` input changes
  protected readonly pos = linkedSignal(() => (this.code(), 0));
  protected readonly states = linkedSignal<(boolean | undefined)[]>(() =>
    new Array(this.code().length).fill(undefined),
  );
  protected readonly start = linkedSignal(() => (this.code(), 0));
  protected readonly streak = signal(0);
  protected readonly muted = signal(false);

  // cumulative tallies for accuracy — count every real keystroke, including ones
  // later corrected, so the figure can't be inflated by backspacing mistakes away
  protected readonly keystrokes = linkedSignal(() => (this.code(), 0));
  protected readonly mistakes = linkedSignal(() => (this.code(), 0));

  // ticks ~twice a second while typing so wpm stays live between keystrokes
  private readonly nowTick = linkedSignal(() => (this.code(), 0));
  private timer?: ReturnType<typeof setInterval>;

  private ac?: AudioContext;

  private readonly editorRef = viewChild<ElementRef<HTMLDivElement>>('editor');

  constructor() {
    // after every caret move, keep it comfortably in view with room to read ahead
    afterRenderEffect(() => {
      this.pos();
      this.scrollCaretIntoView();
    });
  }

  protected readonly lines = computed<Tok[][]>(() => {
    const code = this.code();
    const lines: Tok[][] = [[]];
    for (let i = 0; i < code.length; i++) {
      lines[lines.length - 1].push({ ch: code[i], i });
      if (code[i] === '\n') lines.push([]);
    }
    lines[lines.length - 1].push({ ch: '', i: code.length }); // sentinel for end caret
    return lines;
  });

  protected readonly correct = computed(() => this.states().filter((s) => s === true).length);
  protected readonly progress = computed(() => this.pos() / this.code().length);
  protected readonly finished = computed(() => this.pos() >= this.code().length);
  protected readonly inFlow = computed(() => this.streak() >= 8);

  protected readonly caretLine = computed(() => {
    const code = this.code();
    const p = this.pos();
    let line = 0;
    for (let i = 0; i < p && i < code.length; i++) if (code[i] === '\n') line++;
    return line;
  });

  /** column of the caret within its line (0-based), for the status lines */
  protected readonly caretCol = computed(() => {
    const code = this.code();
    let col = 0;
    for (let i = this.pos() - 1; i >= 0 && code[i] !== '\n'; i--) col++;
    return col;
  });

  protected readonly percent = computed(() => Math.round(this.progress() * 100));

  protected readonly accuracy = computed(() => {
    const k = this.keystrokes();
    return k ? Math.round(((k - this.mistakes()) / k) * 100) : 100;
  });

  protected readonly wpm = computed(() => {
    this.nowTick(); // live dependency: recompute on each timer tick, not just keystrokes
    const start = this.start();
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
    const cls = ['ch', 'tok-' + (this.tokens()[t.i] ?? 'plain')];
    const st = this.states()[t.i];
    if (st === true) cls.push('correct');
    else if (st === false) cls.push('incorrect');
    if (this.pos() === t.i) cls.push('caret');
    if (t.ch === '\n') cls.push('nl');
    return cls.join(' ');
  }

  protected restart(): void {
    this.stopTimer();
    this.pos.set(0);
    this.states.set(new Array(this.code().length).fill(undefined));
    this.streak.set(0);
    this.start.set(0);
    this.keystrokes.set(0);
    this.mistakes.set(0);
    this.stopped.emit();
  }

  protected onKey(e: KeyboardEvent): void {
    if (e.key === 'Escape') {
      this.restart();
      return;
    }

    const code = this.code();
    const p = this.pos();

    if (e.key === 'Backspace') {
      if (p > 0) {
        // ctrl/alt + backspace deletes back to the previous word boundary
        const np = e.ctrlKey || e.altKey ? this.wordStart(code, p) : p - 1;
        const s = [...this.states()];
        for (let i = np; i < p; i++) s[i] = undefined;
        this.states.set(s);
        this.pos.set(np);
        this.streak.set(0);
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
    if (!this.start()) {
      this.start.set(Date.now());
      this.started.emit(); // first keystroke → parent enters focus mode
      this.startTimer(); // begin live wpm ticking
    }

    const ok = typed === code[p];
    this.keystrokes.update((k) => k + 1);
    if (!ok) this.mistakes.update((m) => m + 1);
    const s = [...this.states()];
    s[p] = ok;

    if (ok) {
      this.streak.update((v) => v + 1);
      this.tone(360 + Math.min(this.streak(), 24) * 14, 0.05, 0.07, 'sine');
    } else {
      this.streak.set(0);
      this.tone(140, 0.04, 0.13, 'sine');
    }

    let np = p + 1;
    // auto-advance through indentation after a newline (no pressure on whitespace)
    if (code[p] === '\n') {
      while (np < code.length && (code[np] === ' ' || code[np] === '\t')) {
        s[np] = true;
        np++;
      }
    }
    this.states.set(s);
    this.pos.set(np);
    if (np >= code.length) {
      this.stopTimer(); // freeze final wpm
      this.stopped.emit(); // finished → leave focus mode
    }
  }

  /** keep wpm live while typing; stops itself at the finish line */
  private startTimer(): void {
    if (this.timer) return;
    this.timer = setInterval(() => {
      this.nowTick.update((v) => v + 1);
      if (this.finished()) this.stopTimer();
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
