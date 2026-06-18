import { computed, Injectable, signal } from '@angular/core';
import { Lesson } from './lesson';

/**
 * A user-uploaded set of snippets. The file format is deliberately tiny:
 *
 *   {
 *     "name": "My snippets",        // optional label
 *     "language": "typescript",     // optional Prism id for syntax highlighting
 *     "snippets": [
 *       { "title": "Greeting", "code": "console.log('hi');" }
 *     ]
 *   }
 *
 * A bare array of { code, title? } (or even an array of code strings) is also
 * accepted — see normalize(). Everything is stored in localStorage on this
 * device; nothing is ever uploaded to a server.
 */
export interface CustomSnippet {
  title?: string;
  code: string;
}
export interface CustomSet {
  name?: string;
  language?: string;
  snippets: CustomSnippet[];
}

const KEY = 'recoding.customSet';
const MAX_SNIPPETS = 500;

/** filename extension per Prism id, only for the editor's title bar */
const EXT: Record<string, string> = {
  typescript: 'ts',
  javascript: 'js',
  python: 'py',
  rust: 'rs',
  c: 'c',
  cpp: 'cpp',
  java: 'java',
  go: 'go',
  sql: 'sql',
  ruby: 'rb',
  php: 'php',
  html: 'html',
  css: 'css',
  json: 'json',
  bash: 'sh',
  plain: 'txt',
};

/** the starter file offered by the "template" button */
export const CUSTOM_TEMPLATE: CustomSet = {
  name: 'My snippets',
  language: 'typescript',
  snippets: [
    {
      title: 'Greeting',
      code: "function greet(name: string): string {\n  return `Hi, ${name}!`;\n}",
    },
    {
      title: 'Sum a list',
      code: 'const total = [1, 2, 3, 4].reduce((a, b) => a + b, 0);\nconsole.log(total);',
    },
  ],
};

@Injectable({ providedIn: 'root' })
export class CustomSetService {
  private readonly _set = signal<CustomSet | null>(this.load());

  /** the raw set, read-only (null when the user hasn't uploaded one) */
  readonly set = this._set.asReadonly();

  /** the set mapped into Lesson objects the rest of the app already understands */
  readonly lessons = computed<Lesson[]>(() => {
    const s = this._set();
    if (!s) return [];
    const langId = s.language || 'plain';
    const ext = EXT[langId] ?? 'txt';
    return s.snippets.map((snip, i) => {
      const title = snip.title?.trim() || `Snippet ${i + 1}`;
      return {
        id: `custom-${i}`,
        langId,
        category: 'custom' as const,
        title,
        filename: `${slug(title) || 'snippet_' + (i + 1)}.${ext}`,
        summary: s.name ? `From your set “${s.name}”.` : 'One of your uploaded snippets.',
        code: snip.code,
      };
    });
  });

  readonly count = computed(() => this.lessons().length);

  /**
   * Parse + validate + persist an uploaded file's text. Returns a human-readable
   * error message, or null on success.
   */
  import(text: string): string | null {
    let parsed: unknown;
    try {
      parsed = JSON.parse(text);
    } catch {
      return 'That file isn’t valid JSON.';
    }
    const set = normalize(parsed);
    if (!set) {
      return 'Expected a "snippets" list of { code } items (or an array of snippets).';
    }
    if (!set.snippets.length) {
      return 'No snippets found — add at least one entry with a non-empty "code".';
    }
    if (set.snippets.length > MAX_SNIPPETS) {
      set.snippets = set.snippets.slice(0, MAX_SNIPPETS);
    }
    try {
      localStorage.setItem(KEY, JSON.stringify(set));
    } catch {
      return 'Couldn’t save — the set may be too large for local storage.';
    }
    this._set.set(set);
    return null;
  }

  clear(): void {
    try {
      localStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }
    this._set.set(null);
  }

  private load(): CustomSet | null {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? normalize(JSON.parse(raw)) : null;
    } catch {
      return null;
    }
  }
}

/** kebab/snake a title down to something filename-safe */
function slug(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 40);
}

/** coerce a variety of shapes into a CustomSet, or null if nothing usable */
function normalize(input: unknown): CustomSet | null {
  if (Array.isArray(input)) {
    const snippets = toSnippets(input);
    return snippets ? { snippets } : null;
  }
  if (input && typeof input === 'object') {
    const obj = input as Record<string, unknown>;
    if (!Array.isArray(obj['snippets'])) return null;
    const snippets = toSnippets(obj['snippets']);
    if (!snippets) return null;
    return {
      name: typeof obj['name'] === 'string' ? obj['name'].slice(0, 80) : undefined,
      language: typeof obj['language'] === 'string' ? obj['language'].toLowerCase() : undefined,
      snippets,
    };
  }
  return null;
}

function toSnippets(arr: unknown[]): CustomSnippet[] | null {
  const out: CustomSnippet[] = [];
  for (const item of arr) {
    if (typeof item === 'string') {
      if (item.trim()) out.push({ code: item });
    } else if (item && typeof item === 'object') {
      const code = (item as Record<string, unknown>)['code'];
      const title = (item as Record<string, unknown>)['title'];
      if (typeof code === 'string' && code.trim()) {
        out.push({ code, title: typeof title === 'string' ? title : undefined });
      }
    }
  }
  return out.length ? out : null;
}
