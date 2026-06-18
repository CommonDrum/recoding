import { Category } from '../lesson';

/**
 * The lesson tracks. `basics` drills the everyday syntax of a language; `algorithms`
 * is the classic-algorithms canon, expressed idiomatically per language. Order here
 * is the order the category toggle renders them in.
 */
export const CATEGORIES: Category[] = [
  { id: 'basics', label: 'Basics', blurb: 'Everyday syntax and building blocks of the language.' },
  {
    id: 'algorithms',
    label: 'Algorithms',
    blurb: 'Classic algorithms, written the way the language wants.',
  },
  {
    id: 'data-structures',
    label: 'Data Structures',
    blurb: 'Stacks, trees, maps and friends — built by hand in each language.',
  },
];
