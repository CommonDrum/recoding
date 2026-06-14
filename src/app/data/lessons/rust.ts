import { Lesson } from '../../lesson';

export const RUST_LESSONS: Lesson[] = [
  {
    id: 'rust-algorithms-quick-sort',
    langId: 'rust',
    category: 'algorithms',
    title: 'Quicksort',
    filename: 'quick_sort.rs',
    summary:
      'Quicksort in Rust: ownership moves the vector through each call, and Iterator::partition splits it ' +
      'into the two halves in one pass. concat() stitches the sorted pieces back together.',
    code: `fn quick_sort(mut arr: Vec<i32>) -> Vec<i32> {
    if arr.len() <= 1 {
        return arr;
    }
    let pivot = arr.remove(0);
    let (left, right): (Vec<i32>, Vec<i32>) =
        arr.into_iter().partition(|&n| n < pivot);
    [quick_sort(left), vec![pivot], quick_sort(right)].concat()
}`,
  },
];
