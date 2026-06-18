/**
 * The data model for the typing exercises. These are pure types — the actual
 * records live under data/ (data/languages.ts, data/lessons/*) so they can grow
 * independently and, later, be lifted straight into a database. Each interface
 * here is shaped like the table it would become.
 */

/**
 * Which track a lesson belongs to. 'custom' is reserved for user-uploaded sets
 * (see CustomSetService) — it never appears in the CATEGORIES track list.
 */
export type CategoryId = 'basics' | 'algorithms' | 'data-structures' | 'custom';

/** A lesson track, e.g. "Basics" or "Algorithms". */
export interface Category {
  id: CategoryId;
  /** human-readable label shown on the category toggle */
  label: string;
  /** one-line description of what the track trains (used as a tooltip) */
  blurb: string;
}

/** A language the picker can load lessons for (one row in a `languages` table). */
export interface Language {
  /** stable id; matches the Prism grammar id used for highlighting (e.g. 'python') */
  id: string;
  /** human-readable label shown in the UI (e.g. 'Python') */
  label: string;
  /**
   * Single-path SVG logo (24×24 viewBox, from Simple Icons). Rendered with
   * fill: currentColor so it tints with the active theme — see <lang-icon>.
   */
  iconPath: string;
}

/**
 * A single typing exercise — one row in a `lessons` table. References its
 * language by `langId` rather than embedding the language metadata, so the same
 * language is described once (see data/languages.ts).
 */
export interface Lesson {
  /** stable, unique id, e.g. 'c-basics-hello-world' */
  id: string;
  /** foreign key → Language.id (and the Prism grammar id for highlighting) */
  langId: string;
  /** which track this lesson belongs to */
  category: CategoryId;
  /** short human title shown under the editor, e.g. 'Hello, World' */
  title: string;
  /** filename shown in the editor's title bar */
  filename: string;
  /** a short paragraph: what it does and why it's shaped this way */
  summary: string;
  /** the snippet to type */
  code: string;
}
