import { CategoryId, Lesson } from '../lesson';
import { C_LESSONS } from './lessons/c';
import { TYPESCRIPT_LESSONS } from './lessons/typescript';
import { PYTHON_LESSONS } from './lessons/python';
import { RUST_LESSONS } from './lessons/rust';
import { SQL_LESSONS } from './lessons/sql';

export { LANGUAGES, CUSTOM_LANGUAGE } from './languages';
export { CATEGORIES } from './categories';

/**
 * Every lesson the app knows about, flattened into one list — the shape a
 * `lessons` table would hand back. New languages just add their array here;
 * everything downstream (pools, pickers) is data-driven off this.
 */
export const LESSONS: Lesson[] = [
  ...C_LESSONS,
  ...TYPESCRIPT_LESSONS,
  ...PYTHON_LESSONS,
  ...RUST_LESSONS,
  ...SQL_LESSONS,
];

/** The lessons for one language + category, in declared order. */
export function lessonsFor(langId: string, category: CategoryId): Lesson[] {
  return LESSONS.filter((l) => l.langId === langId && l.category === category);
}

/** True if a language has at least one lesson in the given category. */
export function hasLessons(langId: string, category: CategoryId): boolean {
  return LESSONS.some((l) => l.langId === langId && l.category === category);
}
