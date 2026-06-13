import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Lesson } from '../lesson';

@Component({
  selector: 'code-explainer',
  templateUrl: './code-explainer.html',
  styleUrl: './code-explainer.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CodeExplainer {
  readonly lesson = input.required<Lesson>();
  /** when true (typing in progress) the context dissolves away */
  readonly dimmed = input(false);
}
