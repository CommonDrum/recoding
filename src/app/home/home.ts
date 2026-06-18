import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { CodeTyper } from '../code-typer/code-typer';
import { LangIcon } from '../lang-icon/lang-icon';
import { CategoryId, Lesson } from '../lesson';
import { CATEGORIES, CUSTOM_LANGUAGE, LANGUAGES, LESSONS } from '../data';
import { CUSTOM_TEMPLATE, CustomSetService } from '../custom-set.service';
import { PreferencesService } from '../preferences.service';

@Component({
  selector: 'app-home',
  imports: [
    CodeTyper,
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
  private readonly customSets = inject(CustomSetService);

  /** when checked, indentation auto-fills after a newline instead of being typed */
  protected readonly skipIndentation = signal(true);

  /** registries the pickers are built from — built-in languages plus "Your Code" */
  protected readonly languages = [...LANGUAGES, CUSTOM_LANGUAGE];
  protected readonly categories = CATEGORIES;

  /** the current selection: a language, a track, and a specific lesson within them */
  protected readonly selectedLangId = signal(LANGUAGES[0].id);
  protected readonly selectedCategory = signal<CategoryId>('basics');
  /** id of the active lesson — always picked at random, there's no order here */
  private readonly currentId = signal<string | null>(null);

  /** error from the most recent upload attempt (shown under the upload button) */
  protected readonly uploadError = signal<string | null>(null);

  constructor() {
    this.reshuffle(); // start on a random snippet, not always the first one
  }

  /** true while the "Your Code" set is selected */
  protected readonly isCustom = computed(() => this.selectedLangId() === CUSTOM_LANGUAGE.id);

  /** how many snippets the user has uploaded */
  protected readonly customCount = this.customSets.count;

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

  /** every candidate snippet: the user's own set in custom mode, else the lesson pool */
  protected readonly pool = computed(() => {
    if (this.isCustom()) return this.customSets.lessons();
    return LESSONS.filter(
      (l) => l.langId === this.selectedLangId() && l.category === this.selectedCategory(),
    );
  });

  /** the active lesson, resolved from the pool (falls back to the first entry) */
  protected readonly lesson = computed(() => {
    const pool = this.pool();
    if (!pool.length) return null;
    return pool.find((l) => l.id === this.currentId()) ?? pool[0];
  });

  /** the eyebrow above the snippet: "Your Code" in custom mode, else lang · track */
  protected readonly eyebrow = computed(() => {
    if (this.isCustom()) return this.customSets.set()?.name || 'Your Code';
    return `${this.language().label} · ${this.lesson()?.category ?? ''}`;
  });

  protected selectLanguage(id: string): void {
    this.selectedLangId.set(id);
    // keep the category valid for the newly-selected language (built-in only)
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

  /** jump to a random snippet — used by the shuffle button and the finish screen */
  protected shuffle(): void {
    this.reshuffle();
  }

  /** download the tiny starter template so people can see the format */
  protected downloadTemplate(): void {
    const blob = new Blob([JSON.stringify(CUSTOM_TEMPLATE, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'recoding-template.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  /** read an uploaded JSON file, validate + store it locally, then shuffle into it */
  protected async onUpload(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = ''; // let the same file be chosen again later
    if (!file) return;
    const text = await file.text();
    const error = this.customSets.import(text);
    this.uploadError.set(error);
    if (!error) {
      this.selectedLangId.set(CUSTOM_LANGUAGE.id);
      this.reshuffle();
    }
  }

  /** forget the uploaded set */
  protected clearCustom(): void {
    this.customSets.clear();
    this.uploadError.set(null);
    this.reshuffle();
  }

  /** pick a random snippet from the current pool, avoiding the one already showing */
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
