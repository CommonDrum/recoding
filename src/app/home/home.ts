import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CodeTyper } from '../code-typer/code-typer';
import { AdSlot } from '../ad-slot/ad-slot';
import { Lesson } from '../lesson';
import { PreferencesService } from '../preferences.service';

@Component({
  selector: 'app-home',
  imports: [CodeTyper, AdSlot],
  templateUrl: './home.html',
  styleUrl: './home.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  protected readonly editorStyle = inject(PreferencesService).editorStyle;

  protected readonly lesson: Lesson = {
    filename: 'quickSort.ts',
    language: 'TypeScript',
    langId: 'typescript',
    summary:
      'A classic divide-and-conquer sort, first described by Tony Hoare in 1959. It picks a pivot, ' +
      'splits the remaining values into those smaller and larger than it, then recursively sorts each ' +
      'side and stitches the results back together. This version favours clarity over raw speed — filter ' +
      'expresses the partition declaratively, the recursion mirrors the problem, and the spread operator ' +
      'avoids mutating the input. In real code you would reach for the built-in sort, but typing it out ' +
      'drills the shape of recursive decomposition you will reuse everywhere.',
    code: `function quickSort(arr) {
  if (arr.length <= 1) return arr;
  const pivot = arr[0];
  const left = arr.slice(1).filter(n => n < pivot);
  const right = arr.slice(1).filter(n => n >= pivot);
  return [...quickSort(left), pivot, ...quickSort(right)];
}`,
  };
}
