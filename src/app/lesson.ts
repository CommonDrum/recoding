/** A reusable pattern worth recognising and carrying into real work. */
export interface Pattern {
  name: string;
  note: string;
}

/** A single typing exercise paired with the context that makes it educational. */
export interface Lesson {
  filename: string;
  /** human-readable language label shown in the UI */
  language: string;
  /** Prism grammar id used for syntax highlighting (e.g. 'typescript') */
  langId: string;
  /** where the code comes from — its origin or typical home */
  source: string;
  /** what the code actually does */
  purpose: string;
  /** why it's written this particular way */
  rationale: string;
  /** patterns a reader can reuse on the job */
  patterns: Pattern[];
  /** a few short context lines shown above the editor (dissolve when typing starts) */
  points: string[];
  code: string;
}
