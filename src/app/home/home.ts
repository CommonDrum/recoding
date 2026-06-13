import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CodeTyper } from '../code-typer/code-typer';
import { CodeExplainer } from '../code-explainer/code-explainer';
import { Lesson } from '../lesson';
import { PreferencesService } from '../preferences.service';

@Component({
  selector: 'app-home',
  imports: [CodeTyper, CodeExplainer],
  templateUrl: './home.html',
  styleUrl: './home.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  protected readonly contextOpen = signal(true);
  protected readonly editorStyle = inject(PreferencesService).editorStyle;

  protected readonly lesson: Lesson = {
    filename: 'quickSort.ts',
    language: 'TypeScript',
    langId: 'typescript',
    source:
      'A textbook divide-and-conquer sort first described by Tony Hoare in 1959. This is the concise, functional form you often see in tutorials and interview prep.',
    purpose:
      'Sorts an array of numbers from smallest to largest by repeatedly picking a "pivot", splitting the rest into items below and above it, then sorting each side.',
    rationale:
      'It favours readability over raw speed: filter() expresses the partition declaratively, recursion mirrors the problem definition, and the spread operator stitches the pieces back together. In production you would reach for the built-in sort, but this shape teaches how recursive decomposition works.',
    patterns: [
      {
        name: 'Divide & conquer',
        note: 'Break a big problem into smaller copies of itself — the backbone of search, sorting, and many tree algorithms.',
      },
      {
        name: 'Base case first',
        note: 'Guard the trivial case (length ≤ 1) before recursing so the function always terminates.',
      },
      {
        name: 'Declarative filtering',
        note: 'filter(n => n < pivot) says what you want, not how to loop — clearer and less error-prone in real code.',
      },
      {
        name: 'Immutable assembly',
        note: 'Spread (...) builds a new array instead of mutating inputs, a habit that prevents whole classes of bugs.',
      },
    ],
    code: `function quickSort(arr) {
  if (arr.length <= 1) return arr;
  const pivot = arr[0];
  const left = arr.slice(1).filter(n => n < pivot);
  const right = arr.slice(1).filter(n => n >= pivot);
  return [...quickSort(left), pivot, ...quickSort(right)];
}`,
  };
}
