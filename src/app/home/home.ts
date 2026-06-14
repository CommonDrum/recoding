import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { CodeTyper } from '../code-typer/code-typer';
import { AdSlot } from '../ad-slot/ad-slot';
import { LangIcon } from '../lang-icon/lang-icon';
import { LANGUAGES } from '../lesson';
import { PreferencesService } from '../preferences.service';

@Component({
  selector: 'app-home',
  imports: [CodeTyper, AdSlot, LangIcon, MatIconModule, MatMenuModule, MatTooltipModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  protected readonly editorStyle = inject(PreferencesService).editorStyle;

  /** every snippet the picker can load */
  protected readonly languages = LANGUAGES;

  /** which language is currently loaded (defaults to the first entry) */
  private readonly selectedId = signal(LANGUAGES[0].id);

  /** the active snippet, derived from the selection */
  protected readonly lesson = computed(
    () => this.languages.find((l) => l.id === this.selectedId()) ?? this.languages[0],
  );

  protected select(id: string): void {
    this.selectedId.set(id);
  }
}
