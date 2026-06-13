/** A single typing exercise paired with the context that makes it educational. */
export interface Lesson {
  filename: string;
  /** human-readable language label shown in the UI */
  language: string;
  /** Prism grammar id used for syntax highlighting (e.g. 'typescript') */
  langId: string;
  /** a short paragraph: where it's from, what it does, and why it's shaped this way */
  summary: string;
  code: string;
}
