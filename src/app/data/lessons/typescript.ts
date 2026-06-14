import { Lesson } from '../../lesson';

export const TYPESCRIPT_LESSONS: Lesson[] = [
  {
    id: 'typescript-algorithms-quick-sort',
    langId: 'typescript',
    category: 'algorithms',
    title: 'Quicksort',
    filename: 'quickSort.ts',
    summary:
      'Divide-and-conquer sort (Hoare, 1959): pick a pivot, partition the rest into smaller and larger, ' +
      'then recurse on each side. This form favours clarity — declarative filter, recursion, and spread ' +
      'over in-place swaps.',
    code: `function quickSort(arr: number[]): number[] {
  if (arr.length <= 1) return arr;
  const pivot = arr[0];
  const left = arr.slice(1).filter((n) => n < pivot);
  const right = arr.slice(1).filter((n) => n >= pivot);
  return [...quickSort(left), pivot, ...quickSort(right)];
}`,
  },
];
