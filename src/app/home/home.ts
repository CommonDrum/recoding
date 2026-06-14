import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { CodeTyper } from '../code-typer/code-typer';
import { AdSlot } from '../ad-slot/ad-slot';
import { LangIcon } from '../lang-icon/lang-icon';
import { CategoryId, Lesson } from '../lesson';
import { CATEGORIES, LANGUAGES, LESSONS } from '../data';
import { PreferencesService } from '../preferences.service';

@Component({
  selector: 'app-home',
  imports: [
    CodeTyper,
    AdSlot,
    LangIcon,
    MatButtonModule,
    MatCheckboxModule,
    MatIconModule,
    MatMenuModule,
    MatTooltipModule,
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  protected readonly editorStyle = inject(PreferencesService).editorStyle;

  /** when checked, indentation auto-fills after a newline instead of being typed */
  protected readonly skipIndentation = signal(true);

  /** registries the pickers are built from */
  protected readonly languages = LANGUAGES;
  protected readonly categories = CATEGORIES;

  /** the current selection: a language, a track, and a specific lesson within them */
  protected readonly selectedLangId = signal(LANGUAGES[0].id);
  protected readonly selectedCategory = signal<CategoryId>('basics');
  /** id of the active lesson — always picked at random, there's no order here */
  private readonly currentId = signal<string | null>(null);

  constructor() {
    this.reshuffle(); // start on a random snippet, not always the first one
  }

  /** the language metadata for the current selection (logo + label) */
  protected readonly language = computed(
    () => this.languages.find((l) => l.id === this.selectedLangId()) ?? this.languages[0],
  );

  /** only the categories that actually have lessons for the selected language */
  protected readonly availableCategories = computed(() =>
    this.categories.filter((c) =>
      LESSONS.some((l) => l.langId === this.selectedLangId() && l.category === c.id),
    ),
  );

  /** label for the active track, shown on the category dropdown trigger */
  protected readonly categoryLabel = computed(
    () => this.categories.find((c) => c.id === this.selectedCategory())?.label ?? '',
  );

  /** every lesson in the current language + category */
  protected readonly pool = computed(() =>
    LESSONS.filter(
      (l) => l.langId === this.selectedLangId() && l.category === this.selectedCategory(),
    ),
  );

  /** the active lesson, resolved from the pool (falls back to the first entry) */
  protected readonly lesson = computed(() => {
    const pool = this.pool();
    if (!pool.length) return null;
    return pool.find((l) => l.id === this.currentId()) ?? pool[0];
  });

  protected selectLanguage(id: string): void {
    this.selectedLangId.set(id);
    // keep the category valid for the newly-selected language (not every language
    // has both tracks yet)
    const cats = this.availableCategories();
    if (cats.length && !cats.some((c) => c.id === this.selectedCategory())) {
      this.selectedCategory.set(cats[0].id);
    }
    this.reshuffle();
  }

  protected selectCategory(id: CategoryId): void {
    this.selectedCategory.set(id);
    this.reshuffle();
  }

  /** jump to a random lesson — used by the shuffle button and the finish screen */
  protected shuffle(): void {
    this.reshuffle();
  }

  /** pick a random lesson from the current pool, avoiding the one already showing */
  private reshuffle(): void {
    const pool = this.pool();
    if (!pool.length) {
      this.currentId.set(null);
      return;
    }
    const choices: Lesson[] =
      pool.length > 1 ? pool.filter((l) => l.id !== this.currentId()) : pool;
    this.currentId.set(choices[Math.floor(Math.random() * choices.length)].id);
  }
}
