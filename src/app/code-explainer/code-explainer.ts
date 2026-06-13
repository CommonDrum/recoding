import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { Lesson } from '../lesson';

@Component({
  selector: 'code-explainer',
  templateUrl: './code-explainer.html',
  styleUrl: './code-explainer.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CodeExplainer {
  readonly lesson = input.required<Lesson>();
  readonly open = model(true);

  protected toggle(): void {
    this.open.update((v) => !v);
  }
}
