import { Lesson } from '../../lesson';

export const PYTHON_LESSONS: Lesson[] = [
  {
    id: 'python-algorithms-quick-sort',
    langId: 'python',
    category: 'algorithms',
    title: 'Quicksort',
    filename: 'quick_sort.py',
    summary:
      'The same quicksort, Pythonically: list comprehensions stand in for the filters, and concatenation ' +
      'replaces the spread. Indentation is structure here, so the editor auto-advances through it on each ' +
      'new line.',
    code: `def quick_sort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[0]
    left = [n for n in arr[1:] if n < pivot]
    right = [n for n in arr[1:] if n >= pivot]
    return quick_sort(left) + [pivot] + quick_sort(right)`,
  },
];
