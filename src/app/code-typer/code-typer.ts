import { Component, input, signal, computed, linkedSignal, HostListener } from '@angular/core';

interface Tok { ch: string; i: number; }

@Component({
  selector: 'code-typer',
  templateUrl: './code-typer.html',
  styleUrl: './code-typer.css'
})
export class CodeTyper {
  readonly code = input.required<string>();
  readonly filename = input('untitled.ts');

  // these reset automatically whenever the `code` input changes
  protected readonly pos = linkedSignal(() => { this.code(); return 0; });
  protected readonly states = linkedSignal<(boolean | undefined)[]>(
    () => new Array(this.code().length).fill(undefined)
  );
  protected readonly start = linkedSignal(() => { this.code(); return 0; });
  protected readonly streak = signal(0);
  protected readonly muted = signal(false);
  private ac?: AudioContext;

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

  protected display = (ch: string) => (ch === '\n' ? '↵' : ch === '' ? ' ' : ch);
  protected correct = () => this.states().filter(s => s === true).length;
  protected errors = () => this.states().filter(s => s === false).length;
  protected progress = () => this.pos() / this.code().length;
  protected finished = () => this.pos() >= this.code().length;

  protected accuracy(): number {
    const done = this.correct() + this.errors();
    return done ? Math.round((this.correct() / done) * 100) : 100;
  }

  protected wpm(): number {
    const start = this.start();
    if (!start) return 0;
    const mins = (Date.now() - start) / 60000;
    return mins ? Math.round((this.correct() / 5) / mins) : 0;
  }

  protected restart() {
    this.pos.set(0);
    this.states.set(new Array(this.code().length).fill(undefined));
    this.streak.set(0);
    this.start.set(0);
  }

  private tone(freq: number, gain: number, dur: number, type: OscillatorType) {
    if (this.muted()) return;
    const ac = (this.ac ??= new AudioContext());
    if (ac.state === 'suspended') ac.resume();
    const o = ac.createOscillator(), g = ac.createGain();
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

  @HostListener('window:keydown', ['$event'])
  onKey(e: KeyboardEvent) {
    if (e.key === 'Escape') { this.restart(); return; }
    const code = this.code();
    const p = this.pos();

    if (e.key === 'Backspace') {
      if (p > 0) {
        // ctrl/alt + backspace deletes back to the previous word boundary
        const np = (e.ctrlKey || e.altKey) ? this.wordStart(code, p) : p - 1;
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
    if (!this.start()) this.start.set(Date.now());

    const ok = typed === code[p];
    const s = [...this.states()];
    s[p] = ok;

    if (ok) {
      this.streak.update(v => v + 1);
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
  }

  /** index where the word ending just before `p` begins (skips trailing whitespace first) */
  private wordStart(code: string, p: number): number {
    let i = p;
    while (i > 0 && /\s/.test(code[i - 1])) i--;
    while (i > 0 && /\S/.test(code[i - 1])) i--;
    return i === p ? p - 1 : i; // always delete at least one char
  }
}
