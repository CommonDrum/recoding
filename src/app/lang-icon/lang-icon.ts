import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Renders a single-path brand logo (24×24 viewBox, e.g. from Simple Icons) as an
 * inline SVG that inherits font-size (sized in `em`) and theme colour
 * (fill: currentColor). That keeps language logos visually consistent with the
 * Material icons used elsewhere — muted by default, accent when active — and
 * means they recolour automatically with every theme.
 */
@Component({
  selector: 'lang-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path [attr.d]="path()" />
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
      line-height: 0;
      /* match mat-icon's footprint so logos sit natively in Material controls */
      font-size: 24px;
    }
    svg {
      width: 1em;
      height: 1em;
      fill: currentColor;
    }
  `,
})
export class LangIcon {
  /** SVG path `d` for the logo. */
  readonly path = input.required<string>();
}
