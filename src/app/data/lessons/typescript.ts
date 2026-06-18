import { Lesson } from '../../lesson';

/**
 * TypeScript lessons. Basics are small, idiomatic snippets — the fastest way to
 * build muscle memory for the syntax and its type annotations. Algorithms are the
 * core function on its own, matching the bare-function style of the other
 * languages' snippets.
 */
export const TYPESCRIPT_LESSONS: Lesson[] = [
  // ── basics ──────────────────────────────────────────────────────────────
  {
    id: 'typescript-basics-hello-world',
    langId: 'typescript',
    category: 'basics',
    title: 'Hello, World',
    filename: 'hello_world.ts',
    summary:
      'Every TypeScript journey starts here. console.log writes to standard output, and the string argument is ' +
      'the one piece of data the program carries — no boilerplate, no entry point to declare.',
    code: `console.log('Hello, World!');`,
  },
  {
    id: 'typescript-basics-variables',
    langId: 'typescript',
    category: 'basics',
    title: 'Variables & Types',
    filename: 'variables.ts',
    summary:
      'let allows reassignment, const locks a binding for good. The : annotations spell out each type up front, ' +
      "though TypeScript would infer them from the values just as well — they're documentation the compiler checks.",
    code: `let age: number = 30;
const name: string = 'Ada';
const active: boolean = true;

age = 31;
console.log(\`\${name} is \${age}, active=\${active}\`);`,
  },
  {
    id: 'typescript-basics-arithmetic',
    langId: 'typescript',
    category: 'basics',
    title: 'Arithmetic Operators',
    filename: 'arithmetic.ts',
    summary:
      'The five everyday operators on numbers. Unlike C, / always gives a floating-point result, so 17 / 5 is ' +
      '3.4 — reach for Math.floor or % when you want the whole part or the remainder instead.',
    code: `const a = 17;
const b = 5;

console.log('sum       =', a + b);
console.log('difference=', a - b);
console.log('product   =', a * b);
console.log('quotient  =', a / b);
console.log('remainder =', a % b);`,
  },
  {
    id: 'typescript-basics-template-literals',
    langId: 'typescript',
    category: 'basics',
    title: 'Template Literals',
    filename: 'template_literals.ts',
    summary:
      'Backtick strings interpolate expressions with ${...} and span multiple lines as written. They replace the ' +
      'clumsy + concatenation older code reaches for — any expression inside the braces is evaluated and inlined.',
    code: `const user = 'Ada';
const items = 3;

const message = \`Hi \${user}, you have \${items} item\${items === 1 ? '' : 's'}.\`;
console.log(message);`,
  },
  {
    id: 'typescript-basics-if-else',
    langId: 'typescript',
    category: 'basics',
    title: 'if / else',
    filename: 'if_else.ts',
    summary:
      'Branching with an if / else-if / else ladder. Conditions run top to bottom and the first true branch wins, ' +
      'so order the ranges from most specific to the catch-all at the end.',
    code: `const score = 72;

if (score >= 90) {
  console.log('grade: A');
} else if (score >= 60) {
  console.log('grade: pass');
} else {
  console.log('grade: retake');
}`,
  },
  {
    id: 'typescript-basics-ternary',
    langId: 'typescript',
    category: 'basics',
    title: 'Ternary Operator',
    filename: 'ternary.ts',
    summary:
      "cond ? a : b is an if/else that's an expression — it produces a value instead of running statements. " +
      "Perfect for picking one of two things to assign, like the label for a number's sign.",
    code: `const n = -4;
const sign = n >= 0 ? 'non-negative' : 'negative';

console.log(\`\${n} is \${sign}\`);`,
  },
  {
    id: 'typescript-basics-switch',
    langId: 'typescript',
    category: 'basics',
    title: 'switch Statement',
    filename: 'switch.ts',
    summary:
      'switch dispatches on one value. Each case needs its own break — without it execution falls through to the ' +
      'next case — and default catches everything the cases missed.',
    code: `const day = 3;

switch (day) {
  case 1:
    console.log('Monday');
    break;
  case 3:
    console.log('Wednesday');
    break;
  case 5:
    console.log('Friday');
    break;
  default:
    console.log('weekend');
}`,
  },
  {
    id: 'typescript-basics-for-of',
    langId: 'typescript',
    category: 'basics',
    title: 'for...of Loop',
    filename: 'for_of.ts',
    summary:
      'for...of walks the values of any iterable directly, no index bookkeeping required. It reads cleaner than a ' +
      'counting loop whenever you just want each element in turn.',
    code: `const colors = ['red', 'green', 'blue'];

for (const color of colors) {
  console.log(color);
}`,
  },
  {
    id: 'typescript-basics-while-loop',
    langId: 'typescript',
    category: 'basics',
    title: 'while Loop',
    filename: 'while_loop.ts',
    summary:
      'while keeps the loop going as long as its condition holds, checked before each pass. Here n is halved every ' +
      'iteration until it reaches 1 — the body must move toward making the condition false or it never stops.',
    code: `let n = 16;

while (n > 1) {
  process.stdout.write(\`\${n} \`);
  n = Math.floor(n / 2);
}
console.log();`,
  },
  {
    id: 'typescript-basics-arrays',
    langId: 'typescript',
    category: 'basics',
    title: 'Arrays',
    filename: 'arrays.ts',
    summary:
      'number[] is a growable, ordered list of numbers. Indices start at 0, push appends to the end, and .length ' +
      'always reflects the current size — the workhorse collection you reach for first.',
    code: `const nums: number[] = [4, 8, 15, 16];
nums.push(23);

let sum = 0;
for (const value of nums) {
  sum += value;
}
console.log('sum =', sum);`,
  },
  {
    id: 'typescript-basics-map-filter-reduce',
    langId: 'typescript',
    category: 'basics',
    title: 'map / filter / reduce',
    filename: 'map_filter_reduce.ts',
    summary:
      'The three array workhorses: map transforms each element, filter keeps the ones that pass a test, and reduce ' +
      'folds the whole array down to a single value. Chain them to describe a pipeline without writing a loop.',
    code: `const nums = [1, 2, 3, 4, 5, 6];

const doubledEvens = nums
  .filter((n) => n % 2 === 0)
  .map((n) => n * 2)
  .reduce((acc, n) => acc + n, 0);

console.log(doubledEvens);`,
  },
  {
    id: 'typescript-basics-objects',
    langId: 'typescript',
    category: 'basics',
    title: 'Objects',
    filename: 'objects.ts',
    summary:
      'An object groups related values under named keys. TypeScript infers a type from the literal, so the fields ' +
      'are fixed and typed — reach a value with dot access, and the compiler flags any key that does not exist.',
    code: `const point = { x: 3, y: 4 };

console.log(\`point at (\${point.x}, \${point.y})\`);

const distance = Math.hypot(point.x, point.y);
console.log('distance from origin =', distance);`,
  },
  {
    id: 'typescript-basics-functions',
    langId: 'typescript',
    category: 'basics',
    title: 'Functions & Arrow Functions',
    filename: 'functions.ts',
    summary:
      'A function declaration names its parameter and return types so callers and the compiler agree on the shape. ' +
      'The arrow form is the same idea written compactly — a single expression becomes the implicit return value.',
    code: `function max(a: number, b: number): number {
  return a > b ? a : b;
}

const square = (n: number): number => n * n;

console.log('max(3, 9) =', max(3, 9));
console.log('square(5) =', square(5));`,
  },
  {
    id: 'typescript-basics-optional-default-params',
    langId: 'typescript',
    category: 'basics',
    title: 'Optional & Default Parameters',
    filename: 'optional_params.ts',
    summary:
      'A ? marks a parameter optional, so its type includes undefined; an = supplies a default used when the ' +
      'argument is omitted. Together they let one function serve callers who pass everything and callers who pass less.',
    code: `function greet(name: string, greeting = 'Hello', punctuation?: string): string {
  return \`\${greeting}, \${name}\${punctuation ?? '!'}\`;
}

console.log(greet('Ada'));
console.log(greet('Ada', 'Hi', '.'));`,
  },
  {
    id: 'typescript-basics-interfaces',
    langId: 'typescript',
    category: 'basics',
    title: 'Interfaces & Type Aliases',
    filename: 'interfaces.ts',
    summary:
      'An interface names the shape an object must have; a type alias does the same and can also name unions and ' +
      'primitives. Either one lets you write the structure once and have the compiler enforce it wherever it is used.',
    code: `interface User {
  name: string;
  age: number;
}

type Id = string | number;

function describe(user: User, id: Id): string {
  return \`#\${id}: \${user.name} (\${user.age})\`;
}

console.log(describe({ name: 'Ada', age: 30 }, 7));`,
  },
  {
    id: 'typescript-basics-generics',
    langId: 'typescript',
    category: 'basics',
    title: 'Generics',
    filename: 'generics.ts',
    summary:
      'A generic parameter <T> lets a function work over any type while keeping the connection between input and ' +
      'output. Here first returns whatever element type the array holds, so the result stays precisely typed.',
    code: `function first<T>(items: T[]): T | undefined {
  return items[0];
}

const n = first([10, 20, 30]);
const s = first(['a', 'b', 'c']);

console.log(n, s);`,
  },
  {
    id: 'typescript-basics-enums',
    langId: 'typescript',
    category: 'basics',
    title: 'Enums',
    filename: 'enums.ts',
    summary:
      'An enum gives names to a set of related constants. Left to itself the list counts from 0, so North is 0 and ' +
      'East is 1 — readable names in the source, with a named type you can pass around and switch on.',
    code: `enum Direction {
  North,
  East,
  South,
  West,
}

const heading: Direction = Direction.East;

if (heading === Direction.East) {
  console.log(\`heading east (\${heading})\`);
}`,
  },
  {
    id: 'typescript-basics-destructuring',
    langId: 'typescript',
    category: 'basics',
    title: 'Destructuring',
    filename: 'destructuring.ts',
    summary:
      'Destructuring pulls fields out of objects and arrays into their own variables in one move. It cuts the ' +
      'repetitive value.x, value.y dance and reads like the shape of the data it unpacks.',
    code: `const point = { x: 3, y: 4, label: 'origin' };
const { x, y } = point;

const [first, second] = [10, 20, 30];

console.log(x, y);
console.log(first, second);`,
  },
  {
    id: 'typescript-basics-classes',
    langId: 'typescript',
    category: 'basics',
    title: 'Classes',
    filename: 'classes.ts',
    summary:
      'A class bundles data and the methods that act on it. Marking a constructor parameter private both declares ' +
      'and assigns the field in one step, so the count is hidden state only the methods here can touch.',
    code: `class Counter {
  constructor(private count = 0) {}

  increment(): void {
    this.count++;
  }

  get value(): number {
    return this.count;
  }
}

const c = new Counter();
c.increment();
c.increment();
console.log(c.value);`,
  },
  {
    id: 'typescript-basics-async-await',
    langId: 'typescript',
    category: 'basics',
    title: 'async / await',
    filename: 'async_await.ts',
    summary:
      'async marks a function that returns a Promise, and await pauses inside it until a Promise settles — so ' +
      'asynchronous code reads top to bottom like ordinary statements. Here a small delay stands in for any real wait.',
    code: `function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function main(): Promise<void> {
  console.log('start');
  await delay(100);
  console.log('done');
}

main();`,
  },

  // ── algorithms ──────────────────────────────────────────────────────────
  {
    id: 'typescript-algorithms-quicksort',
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
  {
    id: 'typescript-algorithms-bubble-sort',
    langId: 'typescript',
    category: 'algorithms',
    title: 'Bubble Sort',
    filename: 'bubbleSort.ts',
    summary:
      'The teaching sort: each pass walks the array swapping out-of-order neighbours, so the largest value ' +
      "'bubbles' to the end. The swapped flag turns an already-sorted array into a single O(n) pass.",
    code: `function bubbleSort(arr: number[]): number[] {
  for (let i = 0; i < arr.length - 1; i++) {
    let swapped = false;
    for (let j = 0; j < arr.length - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }
    if (!swapped) break;
  }
  return arr;
}`,
  },
  {
    id: 'typescript-algorithms-insertion-sort',
    langId: 'typescript',
    category: 'algorithms',
    title: 'Insertion Sort',
    filename: 'insertionSort.ts',
    summary:
      'How you sort a hand of cards: take the next value as the key, slide every larger sorted element one place ' +
      'right, then drop the key into the gap. Quadratic in the worst case, but excellent on nearly-sorted data.',
    code: `function insertionSort(arr: number[]): number[] {
  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
  return arr;
}`,
  },
  {
    id: 'typescript-algorithms-binary-search',
    langId: 'typescript',
    category: 'algorithms',
    title: 'Binary Search',
    filename: 'binarySearch.ts',
    summary:
      'Find a value in a sorted array in O(log n) by halving the search window each step. The lo + (hi - lo) / 2 ' +
      'midpoint mirrors the overflow-safe form, and Math.floor keeps the index a whole number.',
    code: `function binarySearch(arr: number[], target: number): number {
  let lo = 0;
  let hi = arr.length - 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`,
  },
  {
    id: 'typescript-algorithms-linear-search',
    langId: 'typescript',
    category: 'algorithms',
    title: 'Linear Search',
    filename: 'linearSearch.ts',
    summary:
      'The baseline search: scan from the front and return the first matching index, or -1 if the value never ' +
      "appears. O(n), but it needs no ordering — the fallback whenever the data isn't sorted.",
    code: `function linearSearch(arr: number[], target: number): number {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1;
}`,
  },
  {
    id: 'typescript-algorithms-fibonacci',
    langId: 'typescript',
    category: 'algorithms',
    title: 'Fibonacci',
    filename: 'fibonacci.ts',
    summary:
      'The iterative Fibonacci: carry the last two numbers in a and b and roll them forward n times. Linear time ' +
      'and constant space — none of the exponential blow-up the naive double-recursion suffers.',
    code: `function fibonacci(n: number): number {
  let a = 0;
  let b = 1;
  for (let i = 0; i < n; i++) {
    [a, b] = [b, a + b];
  }
  return a;
}`,
  },
  {
    id: 'typescript-algorithms-gcd',
    langId: 'typescript',
    category: 'algorithms',
    title: "Euclid's GCD",
    filename: 'gcd.ts',
    summary:
      'One of the oldest algorithms still in use: the greatest common divisor of a and b equals that of b and ' +
      'a % b, so replace the pair with the remainder until it hits zero. The survivor is the answer.',
    code: `function gcd(a: number, b: number): number {
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}`,
  },
  {
    id: 'typescript-algorithms-sieve',
    langId: 'typescript',
    category: 'algorithms',
    title: 'Sieve of Eratosthenes',
    filename: 'sieve.ts',
    summary:
      'Find every prime up to n by elimination: assume all are prime, then for each prime p strike out its ' +
      'multiples. Starting at p*p skips work already done, making it far faster than testing each number alone.',
    code: `function sieve(n: number): number[] {
  const isPrime = new Array<boolean>(n + 1).fill(true);
  isPrime[0] = isPrime[1] = false;
  for (let p = 2; p * p <= n; p++) {
    if (!isPrime[p]) continue;
    for (let m = p * p; m <= n; m += p) {
      isPrime[m] = false;
    }
  }
  return isPrime.flatMap((prime, i) => (prime ? [i] : []));
}`,
  },
  {
    id: 'typescript-algorithms-reverse-string',
    langId: 'typescript',
    category: 'algorithms',
    title: 'Reverse a String',
    filename: 'reverseString.ts',
    summary:
      'Split the string into its characters, reverse the array in place, and join it back together. The most ' +
      'idiomatic one-liner in JavaScript and TypeScript, leaning on the built-in array methods.',
    code: `function reverseString(s: string): string {
  return s.split('').reverse().join('');
}`,
  },
  {
    id: 'typescript-algorithms-reverse-linked-list',
    langId: 'typescript',
    category: 'algorithms',
    title: 'Reverse a Linked List',
    filename: 'reverseList.ts',
    summary:
      'The pointer-rewiring classic: walk the list once, and at each node remember next before flipping the link ' +
      'to point back at prev. When head runs off the end, prev is the new head of the reversed list.',
    code: `interface ListNode {
  value: number;
  next: ListNode | null;
}

function reverseList(head: ListNode | null): ListNode | null {
  let prev: ListNode | null = null;
  while (head !== null) {
    const next = head.next;
    head.next = prev;
    prev = head;
    head = next;
  }
  return prev;
}`,
  },

  // ── data structures ──────────────────────────────────────────────────────
  {
    id: 'typescript-data-structures-stack',
    langId: 'typescript',
    category: 'data-structures',
    title: 'Stack',
    filename: 'stack.ts',
    summary:
      'A stack is last-in, first-out: the value you push most recently is the one pop hands back. Backed by an array, push appends to the end and pop trims it — both touch only the top.',
    code: `class Stack<T> {
  private items: T[] = [];

  push(value: T): void {
    this.items.push(value);
  }

  pop(): T | undefined {
    return this.items.pop();
  }

  peek(): T | undefined {
    return this.items[this.items.length - 1];
  }
}`,
  },
  {
    id: 'typescript-data-structures-queue',
    langId: 'typescript',
    category: 'data-structures',
    title: 'Queue',
    filename: 'queue.ts',
    summary:
      'A queue is first-in, first-out: values leave in the order they arrived. enqueue adds to the back and dequeue removes from the front, mirroring a line at a counter.',
    code: `class Queue<T> {
  private items: T[] = [];

  enqueue(value: T): void {
    this.items.push(value);
  }

  dequeue(): T | undefined {
    return this.items.shift();
  }

  get size(): number {
    return this.items.length;
  }
}`,
  },
  {
    id: 'typescript-data-structures-singly-linked-list',
    langId: 'typescript',
    category: 'data-structures',
    title: 'Singly Linked List',
    filename: 'singly_linked_list.ts',
    summary:
      'Each node holds a value and a link to the next, so the list grows one cell at a time. prepend splices a new node in at the head, and traverse follows next from the head until it hits null.',
    code: `class Node<T> {
  next: Node<T> | null = null;
  constructor(public value: T) {}
}

class LinkedList<T> {
  head: Node<T> | null = null;

  prepend(value: T): void {
    const node = new Node(value);
    node.next = this.head;
    this.head = node;
  }

  *traverse(): Generator<T> {
    for (let n = this.head; n; n = n.next) yield n.value;
  }
}`,
  },
  {
    id: 'typescript-data-structures-doubly-linked-list',
    langId: 'typescript',
    category: 'data-structures',
    title: 'Doubly Linked List',
    filename: 'doubly_linked_list.ts',
    summary:
      'Every node keeps links both ways, so you can walk forward or back. insertAfter wires the new node between a node and its old successor, rejoining all four prev/next links.',
    code: `class Node<T> {
  prev: Node<T> | null = null;
  next: Node<T> | null = null;
  constructor(public value: T) {}
}

function insertAfter<T>(node: Node<T>, value: T): Node<T> {
  const fresh = new Node(value);
  fresh.prev = node;
  fresh.next = node.next;
  if (node.next) node.next.prev = fresh;
  node.next = fresh;
  return fresh;
}`,
  },
  {
    id: 'typescript-data-structures-binary-search-tree',
    langId: 'typescript',
    category: 'data-structures',
    title: 'Binary Search Tree',
    filename: 'binary_search_tree.ts',
    summary:
      'A BST keeps smaller values left and larger right, so each comparison discards half the tree. insert descends to the empty slot, and contains follows the same path to find a value.',
    code: `class Node {
  left: Node | null = null;
  right: Node | null = null;
  constructor(public value: number) {}
}

function insert(root: Node | null, value: number): Node {
  if (!root) return new Node(value);
  if (value < root.value) root.left = insert(root.left, value);
  else root.right = insert(root.right, value);
  return root;
}

function contains(root: Node | null, value: number): boolean {
  if (!root) return false;
  if (value === root.value) return true;
  return value < root.value
    ? contains(root.left, value)
    : contains(root.right, value);
}`,
  },
  {
    id: 'typescript-data-structures-hash-map',
    langId: 'typescript',
    category: 'data-structures',
    title: 'Hash Map',
    filename: 'hash_map.ts',
    summary:
      'A hash map turns a key into a bucket index, then stores key/value pairs there. When two keys collide in the same bucket, both live in it and get scans the list for a match.',
    code: `class HashMap<V> {
  private buckets: [string, V][][] = Array.from({ length: 16 }, () => []);

  private hash(key: string): number {
    let h = 0;
    for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) % this.buckets.length;
    return h;
  }

  put(key: string, value: V): void {
    const bucket = this.buckets[this.hash(key)];
    const pair = bucket.find(([k]) => k === key);
    if (pair) pair[1] = value;
    else bucket.push([key, value]);
  }

  get(key: string): V | undefined {
    return this.buckets[this.hash(key)].find(([k]) => k === key)?.[1];
  }
}`,
  },
  {
    id: 'typescript-data-structures-min-heap',
    langId: 'typescript',
    category: 'data-structures',
    title: 'Min-Heap',
    filename: 'min_heap.ts',
    summary:
      'A binary heap packs a tree into an array, where a node at i parents 2i+1 and 2i+2. push appends the value then sifts it up, swapping with its parent until the smallest sits on top.',
    code: `class MinHeap {
  private heap: number[] = [];

  push(value: number): void {
    this.heap.push(value);
    let i = this.heap.length - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.heap[parent] <= this.heap[i]) break;
      [this.heap[parent], this.heap[i]] = [this.heap[i], this.heap[parent]];
      i = parent;
    }
  }

  peek(): number | undefined {
    return this.heap[0];
  }
}`,
  },
  {
    id: 'typescript-data-structures-graph',
    langId: 'typescript',
    category: 'data-structures',
    title: 'Graph',
    filename: 'graph.ts',
    summary:
      'An adjacency list maps each vertex to its neighbours, so edges live right beside the nodes they touch. addEdge records both directions, and bfs fans out level by level from a start.',
    code: `class Graph {
  private adj = new Map<string, string[]>();
  addEdge(a: string, b: string): void {
    (this.adj.get(a) ?? this.adj.set(a, []).get(a)!).push(b);
    (this.adj.get(b) ?? this.adj.set(b, []).get(b)!).push(a);
  }
  bfs(start: string): string[] {
    const seen = new Set([start]);
    const queue = [start];
    const order: string[] = [];
    while (queue.length) {
      const node = queue.shift()!;
      order.push(node);
      for (const next of this.adj.get(node) ?? []) {
        if (seen.has(next)) continue;
        seen.add(next);
        queue.push(next);
      }
    }
    return order;
  }
}`,
  },
  {
    id: 'typescript-data-structures-trie',
    langId: 'typescript',
    category: 'data-structures',
    title: 'Trie',
    filename: 'trie.ts',
    summary:
      'A trie stores words by sharing prefixes: each node maps a character to a child, so common starts cost nothing extra. insert walks the word creating nodes, and search confirms the end flag.',
    code: `class TrieNode {
  children = new Map<string, TrieNode>();
  end = false;
}
class Trie {
  private root = new TrieNode();
  insert(word: string): void {
    let node = this.root;
    for (const ch of word) {
      node = node.children.get(ch) ?? node.children.set(ch, new TrieNode()).get(ch)!;
    }
    node.end = true;
  }
  search(word: string): boolean {
    let node: TrieNode | undefined = this.root;
    for (const ch of word) {
      node = node.children.get(ch);
      if (!node) return false;
    }
    return node.end;
  }
}`,
  },
  {
    id: 'typescript-data-structures-union-find',
    langId: 'typescript',
    category: 'data-structures',
    title: 'Union-Find',
    filename: 'union_find.ts',
    summary:
      'Disjoint sets track which group each element belongs to via a parent array. find chases parents to the root and flattens the path on the way, so union just points one root at the other.',
    code: `class UnionFind {
  private parent: number[];

  constructor(n: number) {
    this.parent = Array.from({ length: n }, (_, i) => i);
  }

  find(x: number): number {
    while (this.parent[x] !== x) {
      this.parent[x] = this.parent[this.parent[x]];
      x = this.parent[x];
    }
    return x;
  }

  union(a: number, b: number): void {
    this.parent[this.find(a)] = this.find(b);
  }
}`,
  },
];
