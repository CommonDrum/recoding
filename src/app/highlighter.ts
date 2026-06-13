import Prism from 'prismjs';

// --- language registry -----------------------------------------------------
// To add a language: import its Prism component here. That's the only step;
// set a lesson's `langId` to the matching Prism id (e.g. 'python') and it works.
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-rust';
import 'prismjs/components/prism-go';
// ---------------------------------------------------------------------------

/**
 * Tokenises `code` and returns one token-type string per character
 * (length === code.length). Characters map to `.tok-<type>` CSS classes.
 * Unknown languages fall back to a flat 'plain' map so typing still works.
 */
export function highlightTokens(code: string, langId: string): string[] {
  const grammar = Prism.languages[langId];
  if (!grammar) return new Array(code.length).fill('plain');

  const out: string[] = [];
  for (const node of Prism.tokenize(code, grammar)) walk(node, 'plain', out);

  // safety net: never let the highlight map drift from the source length
  if (out.length !== code.length) return new Array(code.length).fill('plain');
  return out;
}

function walk(node: string | Prism.Token, parentType: string, out: string[]): void {
  if (typeof node === 'string') {
    for (let i = 0; i < node.length; i++) out.push(parentType);
    return;
  }
  const type = node.type || parentType;
  const content = node.content;
  if (typeof content === 'string') {
    for (let i = 0; i < content.length; i++) out.push(type);
  } else if (Array.isArray(content)) {
    for (const child of content) walk(child, type, out);
  } else {
    walk(content, type, out);
  }
}
