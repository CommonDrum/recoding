import { Language } from '../lesson';
import { ICON } from './icons';

/**
 * The languages the picker can load lessons for — the registry the dropdown is
 * built from. To add one: register its Prism component in highlighter.ts, add
 * its logo to icons.ts, append an entry here, then add lessons in lessons/.
 *
 * Normalised on purpose: a language is described once here and lessons point at
 * it by `langId` (see Lesson.langId), the way a `languages` table and a foreign
 * key would split it for a database.
 */
export const LANGUAGES: Language[] = [
  { id: 'c', label: 'C', iconPath: ICON.c },
  { id: 'typescript', label: 'TypeScript', iconPath: ICON.typescript },
  { id: 'python', label: 'Python', iconPath: ICON.python },
  { id: 'rust', label: 'Rust', iconPath: ICON.rust },
  { id: 'sql', label: 'SQL', iconPath: ICON.sql },
];
