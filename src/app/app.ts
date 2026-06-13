import { Component, signal, HostListener } from '@angular/core';
import { RouterOutlet } from '@angular/router';

const CODE = `function quickSort(arr) {
  if (arr.length <= 1) return arr;
  const pivot = arr[0];
  const left = arr.slice(1).filter(n => n < pivot);
  const right = arr.slice(1).filter(n => n >= pivot);
  return [...quickSort(left), pivot, ...quickSort(right)];
}`;

interface Tok { ch: string; i: number; }

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly code = CODE;
  protected readonly pos = signal(0);
  protected readonly states = signal<(boolean | undefined)[]>(new Array(CODE.length).fill(undefined));
  protected readonly lines: Tok[][] = this.build();
  private start = 0;

  private build(): Tok[][] {
    const lines: Tok[][] = [[]];
    for (let i = 0; i < CODE.length; i++) {
      lines[lines.length - 1].push({ ch: CODE[i], i });
      if (CODE[i] === '\n') lines.push([]);
    }
    lines[lines.length - 1].push({ ch: '', i: CODE.length }); // sentinel for end caret
    return lines;
  }

  protected display(ch: string): string {
    return ch === '\n' ? '↵' : ch === '' ? ' ' : ch;
  }

  protected correct = () => this.states().filter(s => s === true).length;
  protected errors = () => this.states().filter(s => s === false).length;

  protected accuracy(): number {
    const done = this.correct() + this.errors();
    return done ? Math.round((this.correct() / done) * 100) : 100;
  }

  protected wpm(): number {
    if (!this.start) return 0;
    const mins = (Date.now() - this.start) / 60000;
    return mins ? Math.round((this.correct() / 5) / mins) : 0;
  }

  protected restart() {
    this.pos.set(0);
    this.states.set(new Array(CODE.length).fill(undefined));
    this.start = 0;
  }

  @HostListener('window:keydown', ['$event'])
  onKey(e: KeyboardEvent) {
    if (e.key === 'Escape') { this.restart(); return; }

    const p = this.pos();
    if (e.key === 'Backspace') {
      if (p > 0) {
        const s = [...this.states()];
        s[p - 1] = undefined;
        this.states.set(s);
        this.pos.set(p - 1);
      }
      e.preventDefault();
      return;
    }

    let typed: string | null = null;
    if (e.key === 'Enter') typed = '\n';
    else if (e.key === 'Tab') typed = '\t';
    else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) typed = e.key;
    if (typed === null || p >= CODE.length) return;

    e.preventDefault();
    if (!this.start) this.start = Date.now();

    const s = [...this.states()];
    s[p] = typed === CODE[p];
    let np = p + 1;
    // auto-advance through indentation after a newline
    if (CODE[p] === '\n') {
      while (np < CODE.length && (CODE[np] === ' ' || CODE[np] === '\t')) {
        s[np] = true;
        np++;
      }
    }
    this.states.set(s);
    this.pos.set(np);
  }
}
