import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatRippleModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { PreferencesService } from '../preferences.service';
import { EDITOR_STYLES, EditorStyle, THEMES, ThemeId } from '../preferences';

@Component({
  selector: 'app-preferences-page',
  imports: [MatRippleModule, MatIconModule],
  templateUrl: './preferences-page.html',
  styleUrl: './preferences-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PreferencesPage {
  private readonly prefs = inject(PreferencesService);

  protected readonly themes = THEMES;
  protected readonly editorStyles = EDITOR_STYLES;
  protected readonly current = this.prefs.theme;
  protected readonly currentStyle = this.prefs.editorStyle;
  protected readonly status = this.prefs.status;

  protected select(id: ThemeId): void {
    this.prefs.setTheme(id);
  }

  protected selectStyle(id: EditorStyle): void {
    this.prefs.setEditorStyle(id);
  }
}
