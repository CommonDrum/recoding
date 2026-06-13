import { computed, effect, Injectable, signal } from '@angular/core';
import {
  DEFAULT_PREFERENCES,
  EditorStyle,
  Preferences,
  sanitizePreferences,
  ThemeId,
} from './preferences';
import { fetchPreferences, savePreferences } from './preferences.db';

export type LoadStatus = 'loading' | 'ready' | 'error';

@Injectable({ providedIn: 'root' })
export class PreferencesService {
  private readonly prefs = signal<Preferences>(DEFAULT_PREFERENCES);
  private readonly _status = signal<LoadStatus>('loading');

  /** current preferences, read-only to consumers */
  readonly theme = computed(() => this.prefs().theme);
  readonly editorStyle = computed(() => this.prefs().editorStyle);
  readonly status = this._status.asReadonly();

  constructor() {
    // apply the active theme to <html> whenever it changes — single source of truth
    effect(() => {
      document.documentElement.dataset['theme'] = this.prefs().theme;
    });
    void this.load();
  }

  /** Load from the (mock) DB; fall back to sane defaults if it fails or is empty. */
  async load(): Promise<void> {
    this._status.set('loading');
    try {
      const stored = await fetchPreferences();
      this.prefs.set(sanitizePreferences(stored));
      this._status.set('ready');
    } catch {
      // network/parse failure → keep the app usable with defaults
      this.prefs.set({ ...DEFAULT_PREFERENCES });
      this._status.set('error');
    }
  }

  /** Update one setting and persist optimistically. */
  setTheme(theme: ThemeId): void {
    this.update({ theme });
  }

  setEditorStyle(editorStyle: EditorStyle): void {
    this.update({ editorStyle });
  }

  private update(patch: Partial<Preferences>): void {
    const next = { ...this.prefs(), ...patch };
    this.prefs.set(next); // optimistic: UI reacts immediately
    savePreferences(next).catch(() => this._status.set('error'));
  }
}
