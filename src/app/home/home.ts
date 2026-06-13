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
      'Divide-and-conquer sort (Hoare, 1959): pick a pivot, partition the rest into smaller and larger, ' +
      'then recurse on each side. This form favours clarity — declarative filter, recursion, and spread ' +
      'over in-place swaps.',
    code: `function quickSort(arr) {
  if (arr.length <= 1) return arr;
  const pivot = arr[0];
  const left = arr.slice(1).filter(n => n < pivot);
  const right = arr.slice(1).filter(n => n >= pivot);
  return [...quickSort(left), pivot, ...quickSort(right)];
}`,
  };
}
